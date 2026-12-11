// Asset: feudal_kokeshi_doll | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: Procedural Japanese Kokeshi wooden doll character with rich hand-painted floral kimono decals, bob hairstyle, blush, and warm wooden grain textures.
export const meta = {
    id: 'feudal_kokeshi_doll',
    name: 'Kokeshi Wooden Doll',
    pack: 'feudal_japan',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'doll', 'feudal_japan', 'wooden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sakura_pink', options: ['sakura_pink', 'tsubaki_red', 'indigo_wave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        kimonoObiTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasHairClasp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cherry Blossom Pink', values: { colorway: 'sakura_pink', accentColor: '', buildWidth: 1.0, kimonoObiTier: 1, hasHairClasp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Kokeshi', values: { colorway: 'sakura_pink', accentColor: '', buildWidth: 0.90, kimonoObiTier: 1, hasHairClasp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Empress Camellia', values: { colorway: 'tsubaki_red', accentColor: '', buildWidth: 1.15, kimonoObiTier: 3, hasHairClasp: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Glowing Indigo', values: { colorway: 'indigo_wave', accentColor: '#00E5FF', buildWidth: 1.0, kimonoObiTier: 2, hasHairClasp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wandering Geisha', values: { colorway: 'tsubaki_red', accentColor: '#FF9E2C', buildWidth: 0.95, kimonoObiTier: 2, hasHairClasp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_wooden_geta', 'sakura_paper_parasol', 'folding_bamboo_fan', 'feudal_pagoda_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        makeVinylHead, mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        buildVinylMittenHand, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sakura_pink', 'tsubaki_red', 'indigo_wave'], 'sakura_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.15, 1.0);
    const kimonoObiTier = clampInt(options.kimonoObiTier, 1, 3, 1);
    const hasHairClasp = options.hasHairClasp !== undefined ? Boolean(options.hasHairClasp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, kimonoObiTier, hasHairClasp, nightMode, scale: S });

    const PALETTES = {
        sakura_pink: { kimono: '#E8A7B3', obi: '#C23B58', wood: '#EBDCB9', hair: '#332621', accent: '#FFF6E5' },
        tsubaki_red: { kimono: '#C23B52', obi: '#EBDCB9', wood: '#E2C285', hair: '#262424', accent: '#FF9E2C' },
        indigo_wave: { kimono: '#2F4F7C', obi: '#3B8C5A', wood: '#C8A875', hair: '#1D212A', accent: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sakura_pink;
    const accentHex = resolveHex(accentColor, pal.accent);

    // Kokeshi doll layout: 4.2 head-to-body ratio (chibi design)
    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.22 * S, headRz: 0.22 * S,
        torsoH: 0.48 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.54 * S, torsoLocalY: 0.05 * S, chestLocalY: 0.18 * S, neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S, shoulderHalfW: 0.17 * S * buildWidth,
        upperArmLen: 0.18 * S, lowerArmLen: 0.18 * S,
        hipSpreadX: 0.08 * S * buildWidth, upperLegLen: 0.22 * S, lowerLegLen: 0.22 * S, soleH: 0.04 * S
    });

    // PBR Materials: Wood grain is highly polished (smooth lacquered wood)
    const matWoodSkin = makeMat('mat_kokeshi_skin', 'wood_natural', { color: pal.wood, roughness: 0.35, metalness: 0.04, microKind: 'bark' });
    const matKimono = makeMat('mat_kokeshi_kimono', 'cloth_accent', { color: pal.kimono, roughness: 0.65, metalness: 0.02, microKind: 'cloth_fold' });
    const matObi = makeMat('mat_kokeshi_obi', 'secondary_trim', { color: pal.obi, roughness: 0.70, metalness: 0.04 });
    const matHair = makeMat('mat_kokeshi_hair', 'primary_surface', { color: pal.hair, roughness: 0.28, metalness: 0.02, aoBottom: 0.70 });
    const matClasp = makeMat('mat_kokeshi_clasp', 'metal_hardware', {
        color: accentHex, roughness: 0.24, metalness: 0.58,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.2 : 0.15,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.15, nightEmissive: accentHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura_pink;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_kokeshi_kimono) matByName.mat_kokeshi_kimono.color.set(p.kimono);
        if (matByName.mat_kokeshi_obi) matByName.mat_kokeshi_obi.color.set(p.obi);
        if (matByName.mat_kokeshi_skin) matByName.mat_kokeshi_skin.color.set(p.wood);
        if (matByName.mat_kokeshi_hair) matByName.mat_kokeshi_hair.color.set(p.hair);
        if (matByName.mat_kokeshi_clasp) {
            matByName.mat_kokeshi_clasp.color.set(acc);
            setDayEmissive(matByName.mat_kokeshi_clasp, acc, 0.15);
            setNightEmissive(matByName.mat_kokeshi_clasp, acc, 1.2);
        }
    });

    // Rigid cylindrical bottom base typical of traditional Japanese Kokeshi dolls
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: 'lite_11', useBones: true });

    // Torso spec mimicking a beautifully hand-lathed cylindrical wood block
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    
    // Cylindrical structural bottom sleeve base instead of anatomical legs to keep the iconic doll silhouette
    const baseBlockGeo = makeRoundedBox(L.torsoW * 1.05, 0.16 * S, L.torsoD * 1.05, 0.05 * S, 3, 2.5);
    const baseBlock = makeMesh('kokeshi_base_skirt', baseBlockGeo, matKimono);
    baseBlock.position.set(0, 0.06 * S, 0);
    trunk.hipsPivot.add(baseBlock);
    baseBlockGeo.dispose();

    // Main Torso (Lacquered Wood)
    const torsoMesh = markNamedPart(makeMesh('kokeshi_torso', torsoSpec.makeTorsoGeo(), matWoodSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Conformed Kimono Outer Garment
    const kimonoGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.98, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    const kimonoMesh = markNamedPart(makeMesh('kokeshi_kimono', kimonoGeo, matKimono));
    trunk.torsoPivot.add(kimonoMesh);
    kimonoGeo.dispose();

    // Layered Obi Sash (Kimono Belt)
    const obiGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.25, L.torsoH * (0.25 + 0.12 * kimonoObiTier), { overOuterGarment: true, thickness: 0.016 * S });
    const obiMesh = makeMesh('kokeshi_obi', obiGeo, matObi);
    trunk.torsoPivot.add(obiMesh);
    obiGeo.dispose();

    // Hand-painted Floral Sakura decal on the front of the Kimono
    const canvasDecal = makeCanvasDecal(256, 256, (ctx) => {
        ctx.clearRect(0, 0, 256, 256);
        ctx.fillStyle = '#C23B52'; // Red blossom center
        ctx.beginPath();
        // Five petals flower motif
        for (let i = 0; i < 5; i++) {
            const angle = (i * 2 * Math.PI) / 5;
            const px = 128 + Math.cos(angle) * 45;
            const py = 128 + Math.sin(angle) * 45;
            ctx.arc(px, py, 28, 0, 2 * Math.PI);
        }
        ctx.fill();
        ctx.fillStyle = '#EBDCB9'; // Soft yellow stamen
        ctx.beginPath();
        ctx.arc(128, 128, 18, 0, 2 * Math.PI);
        ctx.fill();
    });

    const decalMat = makeMat('mat_kimono_decal', 'decal_ui', { map: canvasDecal, transparent: true, depthWrite: true });
    mountSurfaceDecal('floral_crest', kimonoMesh, decalMat, [0.18 * S, 0.18 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 });

    // Neck Bridge linking Torso to large Spherical Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.065 * S, 0.072 * S, 0.09 * S, 16), matWoodSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Iconic Rounded Spherical Head of the Kokeshi Doll
    const headMesh = markNamedPart(makeMesh('kokeshi_head', makeVinylHead(L.headH, 24), matWoodSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Minimalistic elegant eyes and rosy blush spots (Classic Asian doll design)
    const rEye = 0.055 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: '#1A1817', showLash: true, skinMat: matWoodSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 18, elevationDeg: -2, normalOffset: -rEye * 0.20 });
        
        // Soft round rosy cheeks (blush)
        const blushObj = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.02 * S, 0.01 * S, 0.005 * S, 2, 2.0), matObi);
        snapToSurface(blushObj, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 26, elevationDeg: -12, normalOffset: 0.002 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWoodSkin }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'cat_omega' });

    // Hair: Bob cut with straight fringe/bangs
    const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { underHelmet: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Traditional red wooden hair clasp/kanzashi pin accessory (Optional structural accent)
    if (hasHairClasp) {
        const pinBaseGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.18 * S, 8);
        const pinBase = makeMesh('hair_pin_shaft', pinBaseGeo, matClasp);
        pinBase.rotation.z = Math.PI * 0.35;
        pinBase.position.set(L.headRx * 0.75, L.headH * 0.82, -L.headRz * 0.35);
        trunk.headPivot.add(pinBase);
        pinBaseGeo.dispose();

        const pinCrestGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.045 * S, 0.01 * S, 2, 2.2);
        const pinCrest = makeMesh('hair_pin_crest', pinCrestGeo, matClasp);
        pinCrest.position.set(L.headRx * 0.95, L.headH * 0.90, -L.headRz * 0.35);
        trunk.headPivot.add(pinCrest);
        pinCrestGeo.dispose();
    }

    // Arms: Conformed sleeves with classic rounded vinyl hands holding bamboo stick handles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matKimono, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.046 * S, rEnd: 0.04 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWoodSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool']
        });
    }

    // Legs: Although Kokeshi dolls are historically solid-body, adding discrete low-profile wooden geta feet
    // under the kimono hem allows dynamic game movement while keeping biped animations compatible
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWoodSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.05 * S, rJoint: 0.045 * S, rEnd: 0.042 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footMeshGeo = makeRoundedBox(0.08 * S, L.soleH, 0.12 * S, 0.012 * S, 2, 2.4);
        const footMesh = makeMesh(`geta_foot_${side}`, footMeshGeo, matObi);
        footMesh.position.set(0, -L.soleH * 0.5, 0.01 * S);
        if (footPivot) {
            footPivot.add(footMesh);
        } else {
            leg.lowerAttachFrame.add(footMesh);
        }
        footMeshGeo.dispose();
    }

    // Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.10 }
    });
    
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_kokeshi_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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