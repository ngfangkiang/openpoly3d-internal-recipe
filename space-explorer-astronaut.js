// Asset: space_explorer_astronaut | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'space_explorer_astronaut',
    name: 'Space Explorer Astronaut',
    pack: 'space_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'astronaut', 'sci-fi', 'vinyl_chibi', 'explorer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'commander_orange', 'void_spec_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        visorStyle: { type: 'select', group: 'structure', default: 'eva_dome', options: ['eva_dome', 'tactical_armored'] },
        hasThrusterPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'NASA White Pioneer', values: { colorway: 'nasa_white', accentColor: '', buildWidth: 1.0, visorStyle: 'eva_dome', hasThrusterPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Probe Operator', values: { colorway: 'nasa_white', accentColor: '', buildWidth: 0.90, visorStyle: 'tactical_armored', hasThrusterPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Commander Heavy', values: { colorway: 'commander_orange', accentColor: '', buildWidth: 1.15, visorStyle: 'eva_dome', hasThrusterPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ghost Void Ops', values: { colorway: 'void_spec_ops', accentColor: '#00E5FF', buildWidth: 1.0, visorStyle: 'tactical_armored', hasThrusterPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Scout Alternate', values: { colorway: 'commander_orange', accentColor: '#FF9E2C', buildWidth: 0.95, visorStyle: 'eva_dome', hasThrusterPack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_survey_rover', 'heavy_mining_laser', 'solar_power_array', 'outpost_airlock_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, makeHelmetShell, makeHelmetVisor,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'commander_orange', 'void_spec_ops'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.15, 1.0);
    const visorStyle = pick(options.visorStyle, ['eva_dome', 'tactical_armored'], 'eva_dome');
    const hasThrusterPack = options.hasThrusterPack !== undefined ? Boolean(options.hasThrusterPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, visorStyle, hasThrusterPack, nightMode, scale: S });

    const PALETTES = {
        nasa_white: { suit: '#EEF5FB', trim: '#2F6FD6', metal: '#B8C4D0', skin: '#F4C6A8', visor: '#FF9E2C' },
        commander_orange: { suit: '#B85D3B', trim: '#2E333B', metal: '#3A414A', skin: '#F2C1A0', visor: '#00E5FF' },
        void_spec_ops: { suit: '#232732', trim: '#FF3B6B', metal: '#525964', skin: '#E8BCA0', visor: '#FF3B6B' }
    };

    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const visorHex = resolveHex(accentColor, pal.visor);

    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.23 * S, headRz: 0.21 * S,
        torsoH: 0.46 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.70 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.33 * S, lowerLegLen: 0.33 * S, soleH: 0.05 * S
    });

    const matSuit = makeMat('mat_astro_suit', 'primary_surface', { color: pal.suit, roughness: 0.48, metalness: 0.05, microKind: 'rubber' });
    const matTrim = makeMat('mat_astro_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.08, microKind: 'cork' });
    const matMetal = makeMat('mat_astro_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matSkin = makeMat('mat_astro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matVisor = makeMat('mat_astro_visor', 'glass_clear', {
        color: visorHex, roughness: 0.08, metalness: 0.35,
        emissive: visorHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: visorHex, dayEmissiveIntensity: 0.30, nightEmissive: visorHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const v = rHex(applied.accentColor, p.visor);
        if (matByName.mat_astro_suit) matByName.mat_astro_suit.color.set(p.suit);
        if (matByName.mat_astro_trim) matByName.mat_astro_trim.color.set(p.trim);
        if (matByName.mat_astro_metal) matByName.mat_astro_metal.color.set(p.metal);
        if (matByName.mat_astro_visor) {
            matByName.mat_astro_visor.color.set(v);
            setDayEmissive(matByName.mat_astro_visor, v, 0.30);
            setNightEmissive(matByName.mat_astro_visor, v, 1.40);
        }
    });

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: 'standard_15', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.045 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_harness', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('astro_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const chestRigGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.02 * S });
    const chestRig = markNamedPart(makeMesh('astro_chest_rig', chestRigGeo, matTrim));
    chestRig.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestRig);
    chestRigGeo.dispose();

    const interfacePanel = makeMesh('astro_chest_panel', makeRoundedBox(0.12 * S, 0.10 * S, 0.024 * S, 0.008 * S, 2, 2.5), matMetal);
    interfacePanel.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.65), L.torsoD * 0.50 + 0.015 * S);
    trunk.upperTorsoHost.add(interfacePanel);

    const indicatorA = makeMesh('indicator_light_a', makeRoundedBox(0.02 * S, 0.02 * S, 0.01 * S, 0.004 * S, 2), matVisor);
    indicatorA.position.set(-0.03 * S, trunk.toUpperTorsoY(L.torsoH * 0.65), L.torsoD * 0.50 + 0.022 * S);
    trunk.upperTorsoHost.add(indicatorA);

    const indicatorB = makeMesh('indicator_light_b', makeRoundedBox(0.02 * S, 0.02 * S, 0.01 * S, 0.004 * S, 2), matVisor);
    indicatorB.position.set(0.03 * S, trunk.toUpperTorsoY(L.torsoH * 0.65), L.torsoD * 0.50 + 0.022 * S);
    trunk.upperTorsoHost.add(indicatorB);

    const neckMesh = makeMesh('neck_gasket', new THREE.CylinderGeometry(0.068 * S, 0.074 * S, 0.12 * S, 12), matTrim);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('astro_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: visorHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 20, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'none', mouthStyle: roleProfile.mouthStyle });

    const helmCfg = { style: 'eva_helmet' };
    const helmShellGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('astro_helmet_shell', helmShellGeo, matSuit));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmShellGeo.dispose();

    const finalVisorStyle = visorStyle === 'eva_dome' ? 'eva_dome' : 'tactical_armored';
    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: finalVisorStyle });
    const visorMesh = markNamedPart(makeMesh('astro_helmet_visor', visorGeo, matVisor));
    visorMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(visorMesh);
    visorGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`arm_gasket_${side}`, makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), matTrim));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const glove = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSuit, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });

        addSocket(`hand_${side}`, glove.host, glove.gripLocalPos, arm.handSocketForwardRot, {
            accepts: ['tool', 'weapon_melee', 'weapon_ranged'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matTrim, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    if (hasThrusterPack) {
        const packPivot = mountPivotAtLocal('thruster_pack_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.60), -L.torsoD * 0.54], {
            role: 'backpack', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] }
        });
        const packGeo = makeRoundedBox(0.26 * S, 0.32 * S, 0.14 * S, 0.03 * S, 2, 2.5);
        const packMesh = makeMesh('astro_thruster_pack', packGeo, matSuit);
        packPivot.add(packMesh);
        packGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const nozzleGeo = new THREE.CylinderGeometry(0.02 * S, 0.03 * S, 0.06 * S, 12);
            const nozzle = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matMetal);
            nozzle.position.set(sgn * 0.09 * S, -0.16 * S, -0.04 * S);
            nozzle.rotation.x = Math.PI * 0.15;
            packPivot.add(nozzle);

            const fxPivot = mountPivotAtLocal(`thruster_fx_${side}_pivot`, nozzle, [0, -0.03 * S, 0], { role: 'vfx_spinner' });
            addSocket(`thruster_fx_${side}`, fxPivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });

    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_astro_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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