// Asset: werewolf_savage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, vinyl chibi werewolf with broken iron shackles, expressive snout, and wolfish tail.
// SSOT Compatibility: Three.js r187+ / WebGPU & WebGL2 safe

export const meta = {
    id: 'werewolf_savage',
    name: 'Werewolf Savage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'monster', 'werewolf', 'fantasy', 'vinyl_chibi', 'gothic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_gray', options: ['shadow_gray', 'timber_brown', 'crimson_lupine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.20, step: 0.05 },
        shackleTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBackSpikes: { type: 'boolean', group: 'structure', default: true },
        rageMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Savage', values: { colorway: 'shadow_gray', accentColor: '', buildWidth: 1.05, shackleTier: 2, hasBackSpikes: true, rageMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Pup', values: { colorway: 'timber_brown', accentColor: '', buildWidth: 0.90, shackleTier: 1, hasBackSpikes: false, rageMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Behemoth', values: { colorway: 'crimson_lupine', accentColor: '', buildWidth: 1.20, shackleTier: 3, hasBackSpikes: true, rageMode: false, scale: 1.20 } },
        night_or_state: { label: 'Raging Moon', values: { colorway: 'shadow_gray', accentColor: '#FF3B6B', buildWidth: 1.10, shackleTier: 3, hasBackSpikes: true, rageMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Timber Stalker', values: { colorway: 'timber_brown', accentColor: '#FF9E2C', buildWidth: 1.00, shackleTier: 1, hasBackSpikes: true, rageMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_shackle_club', 'gothic_tombstone_shield', 'ruined_cemetery_plinth', 'crescent_moon_vfx'],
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

    const colorway = pick(options.colorway, ['shadow_gray', 'timber_brown', 'crimson_lupine'], 'shadow_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.05);
    const shackleTier = clampInt(options.shackleTier, 1, 3, 2);
    const hasBackSpikes = options.hasBackSpikes !== undefined ? Boolean(options.hasBackSpikes) : true;
    const rageMode = Boolean(options.rageMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, shackleTier, hasBackSpikes, rageMode, scale: S });

    const PALETTES = {
        shadow_gray: { fur: '#4A525A', underfur: '#7A828E', skin: '#F4C6A8', leather: '#2E333B', metal: '#B8C4D0', glow: '#00E5FF' },
        timber_brown: { fur: '#6E4726', underfur: '#9C6B3F', skin: '#FFF6E5', leather: '#4A3525', metal: '#D4A24C', glow: '#FF9E2C' },
        crimson_lupine: { fur: '#C93B4B', underfur: '#EEF5FB', skin: '#FFF6E5', leather: '#1F2430', metal: '#3A414A', glow: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.23 * S, headRz: 0.22 * S,
        torsoH: 0.46 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.72 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.47 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.21 * S * buildWidth,
        upperArmLen: 0.24 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.34 * S, lowerLegLen: 0.34 * S, soleH: 0.05 * S
    });

    // Materials
    const matFur = makeMat('mat_werewolf_fur', 'primary_surface', { color: pal.fur, roughness: 0.88, metalness: 0.02, microKind: 'scales' });
    const matUnderfur = makeMat('mat_werewolf_underfur', 'cloth_accent', { color: pal.underfur, roughness: 0.90, metalness: 0.01 });
    const matSkin = makeMat('mat_werewolf_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matLeather = makeMat('mat_werewolf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_werewolf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matGlow = makeMat('mat_werewolf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: rageMode ? 1.6 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_werewolf_fur) matByName.mat_werewolf_fur.color.set(p.fur);
        if (matByName.mat_werewolf_underfur) matByName.mat_werewolf_underfur.color.set(p.underfur);
        if (matByName.mat_werewolf_leather) matByName.mat_werewolf_leather.color.set(p.leather);
        if (matByName.mat_werewolf_metal) matByName.mat_werewolf_metal.color.set(p.metal);
        if (matByName.mat_werewolf_glow) {
            matByName.mat_werewolf_glow.color.set(g);
            setDayEmissive(matByName.mat_werewolf_glow, g, applied.rageMode ? 1.6 : 0.3);
            setNightEmissive(matByName.mat_werewolf_glow, g, 1.6);
        }
    });

    // Rig setup
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso & Mane
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.52, chestRz: L.torsoD * 0.52 });
    const hipsMesh = markNamedPart(makeMesh('werewolf_pelvis', makeRoundedBox(L.torsoW, 0.14 * S, L.torsoD, 0.045 * S, 2, 2.4), matLeather));
    hipsMesh.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(hipsMesh);

    const torsoMesh = markNamedPart(makeMesh('werewolf_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    // Conformed Underbelly Fur Patch
    const bellyGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.85, { clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.01 * S });
    const bellyPatch = makeMesh('werewolf_belly', bellyGeo, matUnderfur);
    bellyPatch.position.set(0, 0, 0.005 * S);
    trunk.torsoPivot.add(bellyPatch);
    bellyGeo.dispose();

    // Ripped Leather Harness
    const harnessGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    const harness = makeMesh('werewolf_harness', harnessGeo, matLeather);
    trunk.torsoPivot.add(harness);
    harnessGeo.dispose();

    // Chest Emblem / Shackle Lock
    const lockMesh = makeMesh('harness_lock', makeRoundedBox(0.06 * S, 0.06 * S, 0.024 * S, 0.01 * S, 2, 2.5), matMetal);
    const lockPos = torsoSpec.evalOuterSurfaceAt(0.12 * S, 0, 0.002 * S);
    lockMesh.position.set(lockPos[0], lockPos[1], lockPos[2]);
    trunk.torsoPivot.add(lockMesh);

    // Spiky lupine back tufts (Asymmetric and savage look)
    if (hasBackSpikes) {
        for (let i = 0; i < 3; i++) {
            const spikeGeo = makeCurvedPatch(0.05 * S, 0.12 * S, 0.025 * S, 2.2, 1.2, { oval: 0.6 });
            const spike = makeMesh(`back_spike_${i}`, spikeGeo, matUnderfur);
            spike.position.set(0, L.torsoH * (0.35 + i * 0.20), -L.torsoD * 0.48);
            spike.rotation.set(-0.35 - i * 0.1, 0, (i % 2 === 0 ? 0.08 : -0.08));
            trunk.torsoPivot.add(spike);
            spikeGeo.dispose();
        }
    }

    // Neck & Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.065 * S, 0.075 * S, 0.12 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Wolf Head Base (Vinyl Head)
    const headMesh = markNamedPart(makeMesh('werewolf_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Lupine Snout & Jaw
    const snoutGeo = makeRoundedBox(0.12 * S, 0.09 * S, 0.15 * S, 0.03 * S, 2, 2.2);
    const snoutMesh = makeMesh('werewolf_snout', snoutGeo, matFur);
    snoutMesh.position.set(0, -0.03 * S, L.headRz * 0.85);
    snoutMesh.rotation.set(0.08, 0, 0);
    trunk.headPivot.add(snoutMesh);
    snoutGeo.dispose();

    // Nose
    const noseMesh = makeMesh('werewolf_nose', makeRoundedBox(0.04 * S, 0.025 * S, 0.025 * S, 0.008 * S, 2, 2.5), matLeather);
    noseMesh.position.set(0, 0.015 * S, L.headRz * 1.40);
    trunk.headPivot.add(noseMesh);

    // Wolf Fangs (Left & Right)
    for (const sgn of [-1, 1]) {
        const fangGeo = new THREE.ConeGeometry(0.012 * S, 0.04 * S, 4);
        const fang = makeMesh(`fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matSkin);
        fang.position.set(sgn * 0.032 * S, -0.075 * S, L.headRz * 1.25);
        fang.rotation.set(Math.PI, 0, sgn * 0.1);
        trunk.headPivot.add(fang);
        fangGeo.dispose();
    }

    // Wolf Ears (Long & pointed)
    for (const sgn of [-1, 1]) {
        const earPivot = mountPivotAtLocal(`ear_${sgn > 0 ? 'l' : 'r'}_pivot`, trunk.headPivot, [sgn * L.headRx * 0.80, L.headH * 0.82, -0.04 * S], {
            role: 'ear_wiggle', order: 'XYZ', limitsDeg: { y: [-15, 15] }
        });
        const earGeo = makeCurvedPatch(0.075 * S, 0.18 * S, 0.025 * S, 2.5, 1.0, { oval: 0.45 });
        const earMesh = makeMesh(`ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFur);
        earMesh.position.set(sgn * 0.01 * S, 0.06 * S, 0);
        earMesh.rotation.set(0.18, 0, -sgn * 0.42);
        earPivot.add(earMesh);

        // Inner Pink/Skin Ear Patch
        const innerEarGeo = makeCurvedPatch(0.045 * S, 0.12 * S, 0.012 * S, 2.5, 1.0, { oval: 0.45 });
        const innerEar = makeMesh(`inner_ear_${sgn > 0 ? 'l' : 'r'}`, innerEarGeo, matSkin);
        innerEar.position.set(sgn * 0.008 * S, 0.05 * S, 0.01 * S);
        innerEar.rotation.set(0.18, 0, -sgn * 0.42);
        earPivot.add(innerEar);

        earGeo.dispose();
        innerEarGeo.dispose();
    }

    // Glowing Eyes
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: glowHex, showLash: true, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 24, elevationDeg: 2, normalOffset: -rEye * 0.15 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'snout_subtle', mouthStyle: roleProfile.mouthStyle });

    // Stylized feral hairstyle / mane back
    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matFur, { underHelmet: false });
    hair.group.position.set(0, L.headH * 0.44, -0.02 * S);
    trunk.headPivot.add(hair.group);

    // Arms, Claws, & Shackles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 25, lowerBendXDeg: -15,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Broken Shackles on Wrists (Asymmetric / Storyteller detailing)
        if (shackleTier >= 1) {
            const shackleW = 0.062 * S;
            const shackleGeo = makeRoundedBox(shackleW, 0.045 * S, shackleW, 0.012 * S, 2, 2.5);
            const shackle = makeMesh(`shackle_${side}`, shackleGeo, matMetal);
            shackle.position.set(0, -L.lowerArmLen * 0.65, 0);
            arm.lowerAttachFrame.add(shackle);

            if (shackleTier >= 2 && (side === 'l' || shackleTier === 3)) {
                // Dangling chain links (only on left for default hero asymmetry)
                const chainGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 4, 8);
                const chainLink = makeMesh(`shackle_chain_${side}`, chainGeo, matMetal);
                chainLink.position.set(0, -L.lowerArmLen * 0.85, 0.025 * S);
                chainLink.rotation.set(0.4, 0.4, 0);
                arm.lowerAttachFrame.add(chainLink);
            }
        }

        // Claw Hands
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        
        // Add Sharp Claws on fingertips
        const clawGeo = new THREE.ConeGeometry(0.008 * S, 0.025 * S, 4);
        const claw = makeMesh(`claw_${side}`, clawGeo, matMetal);
        claw.position.set(0, -0.05 * S, 0.02 * S);
        claw.rotation.set(-Math.PI * 0.4, 0, 0);
        mitten.host.add(claw);
        clawGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_melee: [0, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Shoulder Pauldrons (Left and Right Spikes)
        const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
            role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
        });
        const shoulderSpikeGeo = new THREE.ConeGeometry(0.035 * S, 0.09 * S, 6);
        const shoulderSpike = makeMesh(`pauldron_${side}`, shoulderSpikeGeo, matMetal);
        shoulderSpike.rotation.set(0, 0, -sgn * 0.65);
        shoulderSpike.position.set(sgn * 0.02 * S, 0.02 * S, 0);
        pPivot.add(shoulderSpike);
        shoulderSpikeGeo.dispose();
    }

    // Legs & Savage Claws
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.05 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matUnderfur, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Segmented Werewolf Tail (Skinned Bone Structure)
    const tailPivot = mountPivotAtLocal('tail_pivot', trunk.hipsPivot, [0, 0.06 * S, -L.torsoD * 0.45], {
        role: 'tail_wag', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-30, 30], z: [-15, 15] }
    });
    let parentTailNode = tailPivot;
    const tailSegments = 3;
    const tailSegLen = 0.08 * S;

    for (let i = 0; i < tailSegments; i++) {
        const segBone = mountPivotAtLocal(`tail_${i + 1}_bone`, parentTailNode, [0, -tailSegLen * 0.4, -tailSegLen * 0.9], {
            role: 'tail_flex', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
        });
        const rSeg = 0.045 * S * (1.0 - i * 0.22);
        const segGeo = makeRoundedBox(rSeg * 2.2, rSeg * 2.2, tailSegLen * 1.5, rSeg * 0.6, 2, 2.2);
        const segMesh = makeMesh(`tail_mesh_${i}`, segGeo, matFur);
        segMesh.rotation.set(-0.25, 0, 0);
        segBone.add(segMesh);
        parentTailNode = segBone;
    }

    // Sockets & Colliders
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 2, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addAutoCollider(animGroup, { name: 'col_werewolf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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