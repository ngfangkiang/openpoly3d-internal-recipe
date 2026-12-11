// Asset: imp | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: Horned demon silhouette, asymmetric bandolier/horn, skinned spade tail, optional bat wings

export const meta = {
    id: 'imp',
    name: 'Infernal Imp',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'imp', 'demon', 'monster', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_fiend', options: ['crimson_fiend', 'obsidian_ash', 'emerald_gremlin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Fiend', values: { colorway: 'crimson_fiend', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, hasWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wingless Gremlin', values: { colorway: 'emerald_gremlin', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, hasWings: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Armored Arch-Imp', values: { colorway: 'crimson_fiend', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, hasWings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Ember', values: { colorway: 'obsidian_ash', accentColor: '#FF5A36', buildWidth: 1.0, pauldronsTier: 2, hasWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ash Skirmisher', values: { colorway: 'obsidian_ash', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 2, hasWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['infernal_pitchfork', 'demon_bat_wings', 'dungeon_brazier_stand', 'obsidian_summoning_circle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_fiend', 'obsidian_ash', 'emerald_gremlin'], 'crimson_fiend');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasWings, nightMode, scale: S });

    const PALETTES = {
        crimson_fiend: { skin: '#C93B4B', wingMem: '#782231', cloth: '#3A2832', leather: '#523424', horn: '#2D303A', metal: '#D4A24C', hair: '#262A34', gem: '#FF9E2C' },
        obsidian_ash: { skin: '#4A505E', wingMem: '#2E323D', cloth: '#8C2D3B', leather: '#383036', horn: '#D6C8B2', metal: '#9AA6B5', hair: '#23262E', gem: '#FF5A36' },
        emerald_gremlin: { skin: '#4D8C54', wingMem: '#2F5938', cloth: '#593C2C', leather: '#473022', horn: '#3B2C24', metal: '#C99A45', hair: '#2A2622', gem: '#A6FF3B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_fiend;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_imp_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matWingMem = makeMat('mat_imp_wing_mem', 'organic_skin', { color: pal.wingMem, roughness: 0.58, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather' });
    const matCloth = makeMat('mat_imp_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_imp_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHorn = makeMat('mat_imp_horn', 'stone_mineral', { color: pal.horn, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_imp_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_imp_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_imp_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_imp_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#241B20';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.05;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
            const px = cx + Math.cos(ang) * rOuter * 0.62;
            const py = cy + Math.sin(ang) * rOuter * 0.62;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_fiend;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_imp_skin) matByName.mat_imp_skin.color.set(p.skin);
        if (matByName.mat_imp_wing_mem) matByName.mat_imp_wing_mem.color.set(p.wingMem);
        if (matByName.mat_imp_cloth) matByName.mat_imp_cloth.color.set(p.cloth);
        if (matByName.mat_imp_leather) matByName.mat_imp_leather.color.set(p.leather);
        if (matByName.mat_imp_horn) matByName.mat_imp_horn.color.set(p.horn);
        if (matByName.mat_imp_metal) matByName.mat_imp_metal.color.set(p.metal);
        if (matByName.mat_imp_hair) matByName.mat_imp_hair.color.set(p.hair);
        if (matByName.mat_imp_gem) {
            matByName.mat_imp_gem.color.set(g);
            setDayEmissive(matByName.mat_imp_gem, g, 0.30);
            setNightEmissive(matByName.mat_imp_gem, g, 1.45);
        }
        if (matByName.mat_imp_rune_decal) {
            setDayEmissive(matByName.mat_imp_rune_decal, g, 0.20);
            setNightEmissive(matByName.mat_imp_rune_decal, g, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso, Pelvis & Layered Garments
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('imp_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        clearance: 0.014 * S, thickness: 0.014 * S, openFrontDeg: 76, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('imp_tattered_vest', vestGeo, matCloth)));
    vestGeo.dispose();

    if (pauldronsTier >= 3) {
        const gorgetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.92, {
            isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
        });
        const gorgetMesh = markNamedPart(makeMesh('imp_chest_gorget', gorgetGeo, matMetal));
        gorgetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(gorgetMesh);
        gorgetGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('imp_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('imp_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('imp_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Front & Back Tattered Loincloth Flaps
    const frontFlapGeo = makeSubdividedSheet(0.14 * S, 0.17 * S, 0.012 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.018 * S, wrapCurvX: 0.9, centered: false
    });
    const frontFlap = makeMesh('imp_loincloth_front', frontFlapGeo, matCloth);
    frontFlap.position.set(0, 0.05 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(frontFlap);
    frontFlapGeo.dispose();

    const rearFlapGeo = makeSubdividedSheet(0.15 * S, 0.16 * S, 0.012 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: -0.022 * S, wrapCurvX: -0.8, centered: false
    });
    const rearFlap = makeMesh('imp_loincloth_rear', rearFlapGeo, matCloth);
    rearFlap.position.set(0, 0.04 * S, -(pelvisD * 0.5 + 0.016 * S));
    trunk.hipsPivot.add(rearFlap);
    rearFlapGeo.dispose();

    // Hero Asymmetry #1: Diagonal Leather Bandolier + Circular Rune Medallion
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.34, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.42, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('imp_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rMedallion = 0.036 * S;
    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.24, 0.018 * S);
    const medalGeo = makeLatheProfile([
        [0, -0.008 * S], [rMedallion, -0.008 * S], [rMedallion * 1.04, 0],
        [rMedallion * 0.96, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const medalMesh = makeMesh('imp_rune_medallion', medalGeo, matMetal);
    medalMesh.rotation.set(Math.PI * 0.5, 0, -0.22);
    medalMesh.position.set(medalPos[0], medalPos[1], medalPos[2]);
    trunk.torsoPivot.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('imp_rune_decal', medalMesh, matRuneDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medalMesh
    });

    // Hero Asymmetry #2: Left Hip Potion Pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.54, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.084 * S, 0.072 * S, 0.018 * S, 2, 2.4);
    const pouchMesh = makeMesh('imp_hip_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, 0.04 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('imp_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0.032 * S, 0.012 * S, 0);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Neck, Head, Feral Face, Ears, Asymmetric Horns & Mohawk Crest
    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('imp_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle || 'feral_snout', mouthStyle: roleProfile.mouthStyle || 'tusked_jaw'
    });

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { showCap: false, hasTail: true, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Sculpted Pointed Imp Ears + Asymmetric Left Brass Ear Cuff
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 84, -2, -0.016 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.065 * S, earBase[1] + L.headH * 0.46 + 0.022 * S, earBase[2] - 0.032 * S],
            [earBase[0] + sgn * 0.145 * S, earBase[1] + L.headH * 0.46 + 0.062 * S, earBase[2] - 0.072 * S],
            [earBase[0] + sgn * 0.195 * S, earBase[1] + L.headH * 0.46 + 0.095 * S, earBase[2] - 0.098 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.034 * S, 0.030 * S, 0.018 * S, 0.005 * S], 12, 10, {
            profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`imp_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
            const cuffMesh = makeMesh('imp_ear_cuff_l', cuffGeo, matMetal);
            cuffMesh.position.set(earPts[2][0], earPts[2][1], earPts[2][2]);
            cuffMesh.rotation.set(0.35, 0.55, 0.20);
            trunk.headPivot.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    // Curved Demon Horns (Asymmetric: Right Horn Slightly Chipped with Brass Repair Band)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hBase = evalVinylHeadPoint(L.headH, sgn * 36, 44, -0.020 * S);
        const yOff = L.headH * 0.46;
        const hornPts = side === 'l'
            ? [
                [hBase[0], hBase[1] + yOff, hBase[2]],
                [hBase[0] + sgn * 0.055 * S, hBase[1] + yOff + 0.085 * S, hBase[2] + 0.015 * S],
                [hBase[0] + sgn * 0.105 * S, hBase[1] + yOff + 0.165 * S, hBase[2] - 0.035 * S],
                [hBase[0] + sgn * 0.085 * S, hBase[1] + yOff + 0.245 * S, hBase[2] - 0.085 * S]
            ]
            : [
                [hBase[0], hBase[1] + yOff, hBase[2]],
                [hBase[0] + sgn * 0.052 * S, hBase[1] + yOff + 0.082 * S, hBase[2] + 0.014 * S],
                [hBase[0] + sgn * 0.095 * S, hBase[1] + yOff + 0.150 * S, hBase[2] - 0.028 * S]
            ];
        const hornRadii = side === 'l'
            ? [0.038 * S, 0.030 * S, 0.019 * S, 0.005 * S]
            : [0.038 * S, 0.029 * S, 0.018 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 14, 12, { profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh(`imp_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (side === 'r') {
            const bandGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
            const bandMesh = makeMesh('imp_horn_band_r', bandGeo, matMetal);
            bandMesh.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            bandMesh.rotation.set(Math.PI * 0.42, 0, -0.45);
            trunk.headPivot.add(bandMesh);
            bandGeo.dispose();
        }
    }

    // Skinned Demon Tail with Spade Tip
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -L.torsoD * 0.42], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.03 * S, -0.02 * S, -0.32 * S],
        [0.06 * S, 0.08 * S, -0.46 * S],
        [0.04 * S, 0.20 * S, -0.54 * S]
    ];
    const tailRig = makeSkinnedTube('imp_tail', tailPts, [0.032 * S, 0.024 * S, 0.018 * S, 0.014 * S, 0.010 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-35, 35] }
        });
    }
    const spadeShape = [
        [0, 0.075 * S], [0.046 * S, 0.012 * S], [0.014 * S, -0.018 * S],
        [0, -0.006 * S], [-0.014 * S, -0.018 * S], [-0.046 * S, 0.012 * S]
    ];
    const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadeShape, 0.016 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const spadeMesh = markNamedPart(makeMesh('imp_tail_spade', spadeGeo, matHorn));
    spadeMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    spadeMesh.rotation.set(-0.65, 0, 0);
    tailRig.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    // Articulated Bat-Dragon Back Wings (Structure Knob)
    if (hasWings) {
        const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.44], {
            role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 12] }
        });
        for (const side of ['l', 'r']) {
            const chain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back', wingType: 'bat_dragon', scale: 0.72 * S,
                scapulaHalfW: 0.062 * S, humerusLength: 0.22 * S, radiusLength: 0.25 * S, manusLength: 0.24 * S,
                foldAmount: 0.12
            });
            makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.020 * S, 0.016 * S], matSkin, {
                embed: 0.012 * S, radialSeg: 8, parent: chain.shoulderHost
            });
            makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.016 * S, 0.013 * S], matSkin, {
                embed: 0.012 * S, radialSeg: 8, parent: chain.elbowHost
            });
            for (const [idx, spar] of chain.fingerSparsInWrist.entries()) {
                makeStrutBetween(`wing_spar_${side}_${idx}`, spar.start, spar.end, [spar.isLeadingEdge ? 0.013 * S : 0.009 * S, 0.004 * S], matSkin, {
                    embed: 0.008 * S, radialSeg: 6, parent: chain.wristHost
                });
            }
            const clawGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.006 * S], [0.007 * S, 0.032 * S], [0, 0.052 * S]], 8);
            const clawMesh = makeMesh(`wing_claw_${side}`, clawGeo, matHorn);
            clawMesh.position.set(0, 0.008 * S, 0.006 * S);
            clawMesh.rotation.set(0.55, 0, chain.sgn * -0.35);
            chain.wristHost.add(clawMesh);
            clawGeo.dispose();

            const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
                parent: wingHubBone, scallopDepth: 0.24, camber: 0.04, receiveShadow: false
            });
            if (memRes && memRes.mesh) memRes.mesh.receiveShadow = false;
        }
    }

    // Arms, Bracers, Mitten Hands & Tiered Spiked Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`imp_bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 14);
        const ringMesh = makeMesh(`imp_bracer_ring_${side}`, ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(ringMesh);
        ringGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.14);
            const pMesh = makeMesh(`imp_pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.010 * S, 0.045 * S], [0, 0.072 * S]], 8);
            const spikeMesh = makeMesh(`imp_pauldron_spike_${side}`, spikeGeo, matHorn);
            spikeMesh.position.set(sgn * (pW * 0.48), 0.042 * S, 0);
            spikeMesh.rotation.z = -sgn * 0.48;
            pPivot.add(spikeMesh);
            spikeGeo.dispose();
        }
    }

    // Legs, Shin Wraps & Cloven/Armored Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinWrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.56, clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`imp_shin_wrap_${side}`, shinWrapGeo, matLeather));
        shinWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHorn, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard + Role-Specific Sockets & Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0.01 * S, 0.16 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.04 * S, 0.04 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_imp_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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