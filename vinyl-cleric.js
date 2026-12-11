// Asset: vinyl_cleric | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized fantasy Cleric vinyl toy featuring a high collar robe, conformed tabard, holy sigils, and a back-mounted relic.

export const meta = {
    id: 'vinyl_cleric',
    name: 'Vinyl Cleric',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cleric', 'fantasy', 'vinyl_chibi', 'healer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'holy_devotion', options: ['holy_devotion', 'shadow_covenant', 'nature_grace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Holy Devotion', values: { colorway: 'holy_devotion', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Initiate', values: { colorway: 'holy_devotion', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Archon', values: { colorway: 'nature_grace', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, hasScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lunar Templar', values: { colorway: 'shadow_covenant', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Divine Pilgrim', values: { colorway: 'nature_grace', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cleric_holy_mace', 'divine_hymn_tome', 'temple_altar', 'monastery_gate'],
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

    const colorway = pick(options.colorway, ['holy_devotion', 'shadow_covenant', 'nature_grace'], 'holy_devotion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasScarf, nightMode, scale: S });

    // 60-30-10 Color Scheme with custom vinyl textures
    const PALETTES = {
        holy_devotion: { tunic: '#EEF5FB', trim: '#2F6FD6', metal: '#D4A24C', skin: '#F4C6A8', hair: '#FFF6E5', gem: '#00E5FF' }, // White/Gold/Royal Blue
        shadow_covenant: { tunic: '#3A414A', trim: '#C93B4B', metal: '#525964', skin: '#E8BCA0', hair: '#262A34', gem: '#FF3B6B' }, // Dark Grey/Crimson
        nature_grace: { tunic: '#FFF6E5', trim: '#3B8C5A', metal: '#D4A24C', skin: '#F2C1A0', hair: '#5A3A22', gem: '#FF9E2C' }    // Cream/Sage Green/Copper
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.holy_devotion;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.holy_devotion;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.25);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    // Rigid rig hierarchy setup (Biped Humanoid)
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso structure and layering
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    
    // Hip and Pelvis base wrapper
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Torso body mesh
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    // Layer 1: Cleric Tunic Robe (Outer shell)
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    // Layer 2: Ornate Pectoral Chestplate
    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    // Layer 3: Liturgical Tabard / Sash
    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.12 * S, L.torsoH * 0.88, { isTrimBand: true, thickness: 0.010 * S });
    const tabardMesh = markNamedPart(makeMesh('char_tabard', sashGeo, matLeather));
    trunk.torsoPivot.add(tabardMesh);
    sashGeo.dispose();

    // Cleric sash belt and Holy Sigil buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.055 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.6), matGem, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    // Humanoid Head and Facial construction
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: true, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line' });

    // Mage Waves haircut perfectly styled for Clerics
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Left and Right Skinned Arms with Conformed Bracers & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), matLeather));
        
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Add modular pauldrons hierarchy based on Tier selection
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.12 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // Left and Right Skinned Legs & Boots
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

    // Cleric liturgical scarf decoration
    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matTunic, { scale: S, side: 'l', tasselMat: matMetal });
    }

    // Hardware Interface Socket Standardizations
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    // Rigid box physical collider registration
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