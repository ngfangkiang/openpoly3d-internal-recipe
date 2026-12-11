// Asset: knight_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Heavy Paladin Knight Full Plate Wearable Suite with Hinge-Visor Great Helm and Articulated Pauldrons.

export const meta = {
    id: 'knight_armor',
    name: 'Paladin Knight Armor Suite',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'knight', 'fantasy', 'vinyl_chibi', 'armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_crusader', 'black_templar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Knight', values: { colorway: 'royal_steel', accentColor: '', buildWidth: 1.0, pauldronsTier: 3, hasPlume: true, hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Squire', values: { colorway: 'royal_steel', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, hasPlume: false, hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crusader', values: { colorway: 'gilded_crusader', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, hasPlume: true, hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Templar', values: { colorway: 'black_templar', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, hasPlume: true, hasCape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hedge Knight', values: { colorway: 'black_templar', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, hasPlume: false, hasCape: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crusader_great_sword', 'paladin_heater_shield', 'medieval_armory_anvil', 'knight_outpost_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, makeHelmetShell, makeHelmetVisor,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_crusader', 'black_templar'], 'royal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasPlume, hasCape, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { primary: '#B8C4D0', trim: '#2F6FD6', metal: '#D4A24C', skin: '#F4C6A8', plume: '#C93B4B', gem: '#2F6FD6' },
        gilded_crusader: { primary: '#EEF5FB', trim: '#D4A24C', metal: '#D4A24C', skin: '#FFF6E5', plume: '#EEF5FB', gem: '#FF3B6B' },
        black_templar: { primary: '#3A414A', trim: '#C93B4B', metal: '#525964', skin: '#E8BCA0', plume: '#C93B4B', gem: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_steel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    // PBR Roughness and Metalness Ladder Configured according to hardware contracts
    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmorMain = makeMat('mat_armor_main', 'primary_surface', { color: pal.primary, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.4 });
    const matTrim = makeMat('mat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
    const matMetalGold = makeMat('mat_metal_gold', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matPlume = makeMat('mat_plume', 'cloth_accent', { color: pal.plume, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_armor_main) matByName.mat_armor_main.color.set(p.primary);
        if (matByName.mat_trim) matByName.mat_trim.color.set(p.trim);
        if (matByName.mat_metal_gold) matByName.mat_metal_gold.color.set(p.metal);
        if (matByName.mat_plume) matByName.mat_plume.color.set(p.plume);
        if (matByName.mat_gem) {
            matByName.mat_gem.color.set(g);
            setDayEmissive(matByName.mat_gem, g, 0.2);
            setNightEmissive(matByName.mat_gem, g, 1.4);
        }
    });

    // Rig setup using universal Humanoid Biped
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'standard_15', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // 1. Pelvis / Tassets / Faulds Layer
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const fauldsGeo = makeRoundedBox(pelvisW + 0.02 * S, 0.16 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.038 * S, 2, 2.5);
    const fauldsMesh = markNamedPart(makeMesh('armor_faulds', fauldsGeo, matArmorMain));
    fauldsMesh.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(fauldsMesh);
    fauldsGeo.dispose();

    // Side Tasset armor plates protecting the outer thighs
    for (const sgn of [-1, 1]) {
        const sideStr = sgn > 0 ? 'l' : 'r';
        const tassetGeo = makeCurvedPatch(0.12 * S, 0.15 * S, 0.015 * S, 1.6 / S, 0.8 / S, { oval: 0.65 });
        const tasset = makeMesh(`tasset_${sideStr}`, tassetGeo, matArmorMain);
        tasset.position.set(sgn * (pelvisW * 0.44), -0.04 * S, 0);
        tasset.rotation.set(0.1, 0, -sgn * 0.22);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    // 2. Torso / Cuirass (Breastplate & Backplate)
    const cuirassGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.016 * S, thickness: 0.02 * S, hemFlare: 0.025 * S });
    const cuirassMesh = markNamedPart(makeMesh('armor_cuirass', cuirassGeo, matArmorMain));
    trunk.torsoPivot.add(cuirassMesh);
    cuirassGeo.dispose();

    // Decorative center trim band / Plackart on breastplate
    const plackartGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.25, L.torsoH * 0.70, { isTrimBand: true, clearance: 0.020 * S, thickness: 0.015 * S });
    const plackartMesh = makeMesh('armor_plackart', plackartGeo, matTrim);
    trunk.torsoPivot.add(plackartMesh);
    plackartGeo.dispose();

    // Golden cross crest emblem on chest
    const chestCrestGeo = makeRoundedBox(0.08 * S, 0.12 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const chestCrest = makeMesh('armor_chest_crest', chestCrestGeo, matMetalGold);
    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.55, 0, 0.015 * S);
    chestCrest.position.set(crestPos[0], crestPos[1], crestPos[2]);
    trunk.torsoPivot.add(chestCrest);
    chestCrestGeo.dispose();

    // Heavy Knightly Belt with gold buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.015 * S });
    const beltMesh = makeMesh('armor_belt', beltGeo, matLeather);
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.065 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.6);
    const buckle = makeMesh('armor_belt_buckle', buckleGeo, matMetalGold, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // 3. Great Helm (Helmet & Visor)
    const headMesh = markNamedPart(makeMesh('armor_head_under', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Eyes visible inside the visor slit
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 20, elevationDeg: -2, normalOffset: -rEye * 0.18 });
    }

    const helmCfg = {
        style: 'combat_helm',
        expand: 0.022 * S,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 56, // degrees aperture
        faceTopElevDeg: 14,
        faceBotElevDeg: -16,
        chinGuard: true,
        crownRidge: 0.015 * S
    };

    const helmGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('armor_great_helm', helmGeo, matArmorMain));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    // Hinged medieval frog-mouth visor
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0.10 * S], {
        role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.022 * S,
        keelRidge: 0.025 * S, // Medieval pointed ridge
        pivotOrigin: [0, 0.04 * S, 0.10 * S]
    });
    const visorMesh = markNamedPart(makeMesh('armor_helm_visor', visorGeo, matTrim));
    visorPivot.add(visorMesh);
    visorGeo.dispose();

    // Plume ornament / Feather crown on top of the helm
    if (hasPlume) {
        const plumePivot = mountPivotAtLocal('plume_pivot', trunk.headPivot, [0, L.headH * 0.46 + L.headH * 0.54, -0.04 * S], {
            role: 'plume_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-15, 15] }
        });
        const plumeGeo = makeRoundedBox(0.04 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, 2.2);
        const plumeMesh = makeMesh('armor_plume', plumeGeo, matPlume);
        plumeMesh.position.set(0, 0.08 * S, -0.04 * S);
        plumeMesh.rotation.set(-0.2, 0, 0);
        plumePivot.add(plumeMesh);
        plumeGeo.dispose();
    }

    // 4. Arms & Pauldrons (Shoulder Plates)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmorMain, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -15,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Vambraces / Bracers cuff
        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, bracerGeo, matArmorMain));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Articulated Heavy Pauldrons (Tier 1-3)
        if (pauldronsTier >= 1) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.04 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-12, 45] } : { z: [-45, 12] }
            });

            const pW = 0.13 * S * (0.80 + pauldronsTier * 0.14);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.5 / Math.max(0.04, pW), 1.2 / Math.max(0.04, pH), { oval: 0.70 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmorMain));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.32), 0.024 * S, 0);
            pPivot.add(pMesh);

            // Adding secondary overlay tier plates for higher tiers
            if (pauldronsTier >= 2) {
                const subPlatGeo = makeCurvedPatch(pW * 0.9, pH * 0.45, 0.018 * S, 2.5 / Math.max(0.04, pW), 1.2 / Math.max(0.04, pH));
                const subPlate = makeMesh(`pauldron_sub_${side}`, subPlatGeo, matTrim);
                subPlate.position.set(0, -pH * 0.35, 0.008 * S);
                pMesh.add(subPlate);
                subPlatGeo.dispose();
            }
            pGeo.dispose();
        }
    }

    // 5. Legs & Boots (Greaves & Sollerets)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matArmorMain, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Greaves cuff protecting shins
        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matArmorMain));

        // Sabatons/Boots Sollerets assembly
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            primary: matArmorMain, sole: matLeather, hardware: matMetalGold, steel: matArmorMain, trim: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // 6. Skinned Cape gear
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matPlume, { scale: S, style: 'full_cape', claspMat: matMetalGold });
    }

    // Standard Universal Sockets Registration
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });

    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    // Sword Sheath socket on left hip for weapons
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.05 * S, 0.04 * S], [0, 0.4, Math.PI * 0.75], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_armor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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