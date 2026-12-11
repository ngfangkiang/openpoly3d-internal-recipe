// Asset: gladiator_champion_net_sling | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Roman Gladiator Champion with Diagonal Retiarius Net-Sling, Galerus Pauldron & Trimmed Crest Helmet
// Rig: biped_humanoid (lite_11 / standard_15 unified skeleton) + articulated visor_pivot, pauldron_l/r_pivot & skinned tabards

export const meta = {
    id: 'gladiator_champion_net_sling',
    name: 'Gladiator Champion with Net-Sling & Trimmed Crest',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'gladiator', 'champion', 'roman', 'arena', 'warrior', 'vinyl_chibi'],
    region: ['mediterranean', 'greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_bronze', options: ['imperial_bronze', 'crimson_arena', 'obsidian_champion'] },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'trimmed_crest_helm', options: ['trimmed_crest_helm', 'visored_murmillo', 'bare_laurel'] },
        hasNetSling: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arena Champion',
            values: { colorway: 'imperial_bronze', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'trimmed_crest_helm', hasNetSling: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Retiarius',
            values: { colorway: 'crimson_arena', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_laurel', hasNetSling: true, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Colosseum Titan',
            values: { colorway: 'imperial_bronze', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'visored_murmillo', hasNetSling: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Champion',
            values: { colorway: 'obsidian_champion', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'trimmed_crest_helm', hasNetSling: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unburdened Duelist',
            values: { colorway: 'crimson_arena', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'visored_murmillo', hasNetSling: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gladiator_trident_spear', 'arena_buckler_shield', 'roman_colosseum_brazier', 'greco_roman_arena_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_bronze', 'crimson_arena', 'obsidian_champion'], 'imperial_bronze');
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['trimmed_crest_helm', 'visored_murmillo', 'bare_laurel'], 'trimmed_crest_helm');
    const hasNetSling = options.hasNetSling !== undefined ? Boolean(options.hasNetSling) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, buildWidth, pauldronsTier, headgearStyle, hasNetSling, nightMode, scale: S });

    const PALETTES = {
        imperial_bronze: {
            skin: '#EAB594', cloth: '#B92B3B', leather: '#5A3A22', bronze: '#D4A24C',
            iron: '#3A414A', net: '#CCB384', hair: '#3B2820', crestTip: '#E8C56E', gem: '#FF9E2C'
        },
        crimson_arena: {
            skin: '#E5AE8B', cloth: '#9E1F2E', leather: '#4B2E1E', bronze: '#C8923E',
            iron: '#323842', net: '#C2A878', hair: '#2A2220', crestTip: '#F2E5C6', gem: '#FF3B6B'
        },
        obsidian_champion: {
            skin: '#DEA482', cloth: '#4A244D', leather: '#2C272B', bronze: '#8D99A8',
            iron: '#242933', net: '#B8A58A', hair: '#232732', crestTip: '#D4A24C', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.imperial_bronze;
    const gemHex = resolveHex(options.accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S, rBoss: 0.046 * S, rStud: 0.011 * S, rWeight: 0.015 * S
    });

    const matSkin = makeMat('mat_glad_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_glad_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_glad_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrestTrim = makeMat('mat_glad_crest_trim', 'cloth_accent', { color: pal.crestTip, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_glad_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBronze = makeMat('mat_glad_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_glad_iron', 'secondary_trim', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matNet = makeMat('mat_glad_net', 'wood_natural', { color: pal.net, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matHair = makeMat('mat_glad_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_glad_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_glad_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.52);
        ctx.lineTo(cx, cy - rad * 0.48);
        ctx.moveTo(cx - rad * 0.28, cy - rad * 0.10);
        ctx.lineTo(cx + rad * 0.28, cy - rad * 0.10);
        ctx.moveTo(cx - rad * 0.28, cy - rad * 0.10);
        ctx.lineTo(cx - rad * 0.28, cy - rad * 0.42);
        ctx.moveTo(cx + rad * 0.28, cy - rad * 0.10);
        ctx.lineTo(cx + rad * 0.28, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = pal.crestTip;
        ctx.font = `bold ${Math.round(w * 0.18)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + rad * 0.34, w * 0.62);
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_bronze;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_glad_skin) matByName.mat_glad_skin.color.set(p.skin);
        if (matByName.mat_glad_cloth) matByName.mat_glad_cloth.color.set(p.cloth);
        if (matByName.mat_glad_crest_trim) matByName.mat_glad_crest_trim.color.set(p.crestTip);
        if (matByName.mat_glad_leather) matByName.mat_glad_leather.color.set(p.leather);
        if (matByName.mat_glad_bronze) matByName.mat_glad_bronze.color.set(p.bronze);
        if (matByName.mat_glad_iron) matByName.mat_glad_iron.color.set(p.iron);
        if (matByName.mat_glad_net) matByName.mat_glad_net.color.set(p.net);
        if (matByName.mat_glad_hair) matByName.mat_glad_hair.color.set(p.hair);
        if (matByName.mat_glad_gem) {
            matByName.mat_glad_gem.color.set(g);
            setDayEmissive(matByName.mat_glad_gem, g, 0.24);
            setNightEmissive(matByName.mat_glad_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('gladiator_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const subligaculumGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, 0.155 * S, {
        clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('gladiator_subligaculum', subligaculumGeo, matCloth)));
    subligaculumGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('gladiator_pectoral_guard', cuirassGeo, matBronze));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, ribFrac] of [0.55, 0.89].entries()) {
        const ribY = L.torsoH * ribFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.011 * S, ribY + 0.011 * S, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMesh = markNamedPart(makeMesh(`pectoral_trim_rib_${idx}`, ribGeo, matIron));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const chestBossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestBossGeo = makeRoundedBox(L.rBoss * 2, L.rBoss * 2, 0.022 * S, 0.010 * S, 2, 2.5);
    const chestBoss = markNamedPart(makeMesh('chest_champion_boss', chestBossGeo, matBronze));
    chestBoss.position.set(chestBossPos[0], trunk.toUpperTorsoY(chestBossPos[1]), chestBossPos[2]);
    trunk.upperTorsoHost.add(chestBoss);
    chestBossGeo.dispose();
    mountSurfaceDecal('decal_chest_emblem', chestBoss, matEmblemDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.004 * S);
    const backBossGeo = makeRoundedBox(0.115 * S, 0.115 * S, 0.024 * S, 0.014 * S, 2, 2.5);
    const backBoss = markNamedPart(makeMesh('back_harness_plate', backBossGeo, matBronze));
    backBoss.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backBoss);
    backBossGeo.dispose();

    const backGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.6);
    const backGem = makeMesh('back_plate_seal', backGemGeo, matGem, false);
    backGem.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.014 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const balteusGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.165 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('gladiator_balteus_belt', balteusGeo, matLeather)));
    balteusGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.082 * S, 0.072 * S, 0.024 * S, 0.010 * S, 2, 2.6);
    const buckleFrame = makeMesh('balteus_buckle_frame', buckleFrameGeo, matBronze);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.6);
    const buckleCore = makeMesh('balteus_buckle_core', buckleCoreGeo, matGem, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const beltStudAngles = [-Math.PI * 0.78, -Math.PI * 0.48, -Math.PI * 0.24, Math.PI * 0.24, Math.PI * 0.48, Math.PI * 0.78, Math.PI];
    for (const [idx, ang] of beltStudAngles.entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.11 * S, ang, 0.003 * S);
        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        const stud = makeMesh(`balteus_stud_${idx}`, studGeo, matBronze, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const frontTabardGeo = makeSubdividedSheet(0.145 * S, 0.23 * S, 0.016 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.18,
        curveZ: 0.024 * S, wrapCurvX: 1.0, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const frontTabard = bindAutoSkinByAxis('gladiator_front_tabard', frontTabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard_front', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    frontTabard.group.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.012 * S);
    frontTabardGeo.dispose();

    const rearTabardGeo = makeSubdividedSheet(0.20 * S, 0.26 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.24,
        curveZ: -0.036 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const rearTabard = bindAutoSkinByAxis('gladiator_rear_pteruges', rearTabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard_rear', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    rearTabard.group.position.set(0, 0.055 * S, -(pelvisD * 0.5 + 0.014 * S));
    rearTabardGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.17 * S, 0.018 * S, 3.2 / S, 1.0 / S, { oval: 0.55 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matLeather);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.14);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.010 * S), -0.02 * S, 0);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    if (hasNetSling) {
        const strapStartFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, Math.PI * 0.30, 0.010 * S);
        const strapEndFront = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.36, 0.012 * S);
        const frontSlingGeo = makeTorsoConformedStrap(torsoSpec, strapStartFront, strapEndFront, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('net_sling_strap_front', frontSlingGeo, matLeather)));
        frontSlingGeo.dispose();

        const strapStartBack = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, Math.PI * 0.72, 0.010 * S);
        const strapEndBack = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.68, 0.012 * S);
        const backSlingGeo = makeTorsoConformedStrap(torsoSpec, strapStartBack, strapEndBack, {
            mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S
        });
        trunk.torsoPivot.add(makeMesh('net_sling_strap_back', backSlingGeo, matLeather));
        backSlingGeo.dispose();

        const slingClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, Math.PI * 0.24, 0.024 * S);
        const slingClaspGeo = makeRoundedBox(0.046 * S, 0.046 * S, 0.024 * S, 0.008 * S, 2, 2.5);
        const slingClasp = makeMesh('net_sling_shoulder_clasp', slingClaspGeo, matBronze);
        slingClasp.position.set(slingClaspPos[0], slingClaspPos[1], slingClaspPos[2]);
        trunk.torsoPivot.add(slingClasp);
        slingClaspGeo.dispose();

        const slingGemGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const slingGem = makeMesh('net_sling_clasp_gem', slingGemGeo, matGem, false);
        slingGem.position.set(slingClaspPos[0], slingClaspPos[1], slingClaspPos[2] + 0.012 * S);
        trunk.torsoPivot.add(slingGem);
        slingGemGeo.dispose();

        for (let strand = 0; strand < 3; strand++) {
            const pts = [];
            const radShift = (strand - 1) * 0.016 * S;
            const yShift = (strand - 1) * 0.018 * S;
            const steps = 11;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const y = Math.max(0.06 * S, Math.min(L.torsoH * 0.94, (L.torsoH * 0.92) * (1 - t) + (0.11 * S) * t + yShift));
                const ang = (Math.PI * 0.34) * (1 - t) + (-Math.PI * 0.42) * t;
                const p = torsoSpec.evalOuterSurfaceAt(y, ang, 0.032 * S + Math.abs(radShift) * 0.5);
                pts.push([p[0] + radShift * 0.6, p[1], p[2]]);
            }
            const netStrandGeo = makeTaperedTube(pts, 0.016 * S, 16, 8, { profile: 'round' });
            trunk.torsoPivot.add(markNamedPart(makeMesh(`net_sling_front_coil_${strand}`, netStrandGeo, matNet)));
            netStrandGeo.dispose();
        }

        for (let strand = 0; strand < 3; strand++) {
            const pts = [];
            const yShift = (strand - 1) * 0.020 * S;
            const steps = 11;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const y = Math.max(0.06 * S, Math.min(L.torsoH * 0.94, (L.torsoH * 0.90) * (1 - t) + (0.10 * S) * t + yShift));
                const ang = (Math.PI * 0.72) * (1 - t) + (Math.PI * 1.46) * t;
                const p = torsoSpec.evalOuterSurfaceAt(y, ang, 0.034 * S + (strand === 1 ? 0.012 * S : 0));
                pts.push(p);
            }
            const backCoilGeo = makeTaperedTube(pts, 0.018 * S, 16, 8, { profile: 'round' });
            trunk.torsoPivot.add(markNamedPart(makeMesh(`net_sling_back_coil_${strand}`, backCoilGeo, matNet)));
            backCoilGeo.dispose();
        }

        const hipBundlePos = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.64, 0.044 * S);
        const hipBundleGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.095 * S, 0.038 * S, 2, 2.3);
        const hipBundle = markNamedPart(makeMesh('net_sling_hip_bundle', hipBundleGeo, matNet));
        hipBundle.position.set(hipBundlePos[0], hipBundlePos[1], hipBundlePos[2]);
        hipBundle.rotation.set(0.18, -0.35, -0.22);
        trunk.torsoPivot.add(hipBundle);
        hipBundleGeo.dispose();

        const cinchGeo = makeRoundedBox(0.122 * S, 0.026 * S, 0.108 * S, 0.008 * S, 2, 2.5);
        const cinch = makeMesh('net_bundle_cinch', cinchGeo, matLeather);
        cinch.position.set(hipBundlePos[0], hipBundlePos[1], hipBundlePos[2]);
        cinch.rotation.set(0.18, -0.35, -0.22);
        trunk.torsoPivot.add(cinch);
        cinchGeo.dispose();

        const weightProfile = [
            [0, -0.024 * S], [L.rWeight * 0.65, -0.018 * S], [L.rWeight, -0.004 * S],
            [L.rWeight * 0.55, 0.016 * S], [0, 0.022 * S]
        ];
        const weightGeo = makeLatheProfile(weightProfile, 10);
        const weightOffsets = [
            [-0.032 * S, -0.072 * S, 0.020 * S],
            [0.002 * S, -0.080 * S, -0.010 * S],
            [0.034 * S, -0.068 * S, -0.026 * S],
            [-0.018 * S, -0.076 * S, -0.034 * S]
        ];
        for (const [idx, wo] of weightOffsets.entries()) {
            const wt = makeMesh(`net_lead_weight_${idx}`, weightGeo, matBronze, false);
            wt.position.set(hipBundlePos[0] + wo[0], hipBundlePos[1] + wo[1], hipBundlePos[2] + wo[2]);
            trunk.torsoPivot.add(wt);
        }
        weightGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.062 * S, -0.018 * S], [0.082 * S, -0.012 * S], [0.086 * S, 0.010 * S],
        [0.074 * S, 0.020 * S], [0.062 * S, 0.016 * S]
    ], 16);
    const collarMesh = makeMesh('gladiator_neck_torc', collarGeo, matBronze);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('gladiator_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.25, 0.72, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'bare_laurel') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBronze });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const wreathPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -155 + (310 * i) / 16;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            wreathPts.push([p[0], p[1] + headCenterY, p[2]]);
        }
        const wreathBandGeo = makeTaperedTube(wreathPts, 0.010 * S, 20, 8, { profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh('champion_laurel_band', wreathBandGeo, matBronze)));
        wreathBandGeo.dispose();

        for (const [idx, az] of [-110, -75, -40, 40, 75, 110].entries()) {
            const lp = evalVinylHeadPoint(L.headH, az, 29, 0.018 * S);
            const leafGeo = makeRoundedBox(0.016 * S, 0.044 * S, 0.028 * S, 0.006 * S, 2, 2.5);
            const leaf = makeMesh(`laurel_leaf_${idx}`, leafGeo, matBronze, false);
            leaf.position.set(lp[0], lp[1] + headCenterY, lp[2]);
            leaf.rotation.set(0.32, (az * Math.PI) / 180, az > 0 ? -0.35 : 0.35);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: headgearStyle === 'visored_murmillo' ? 'combat_helm' : 'open_face',
            expand: 1.07, crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.08,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -38,
            browPeak: 0.024 * S, browOverhang: 0.028 * S, napeFlare: 0.026 * S,
            cheekDropDeg: 22, napeDropDeg: 24, chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('gladiator_helmet_shell', helmGeo, matBronze));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestAngles = [
            { az: 0, el: 48 }, { az: 0, el: 64 }, { az: 0, el: 80 },
            { az: 180, el: 84 }, { az: 180, el: 66 }, { az: 180, el: 46 },
            { az: 180, el: 26 }, { az: 180, el: 10 }
        ];
        const keelPts = crestAngles.map(({ az, el }) => {
            const p = evalVinylHeadPoint(L.headH, az, el, 0.036 * S);
            return [p[0], p[1] + headCenterY, p[2]];
        });
        const keelGeo = makeTaperedTube(keelPts, 0.022 * S, 18, 8, { profile: 'd_trim', aspect: 1.35, widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helmet_crest_keel', keelGeo, matBronze)));
        keelGeo.dispose();

        const plumePts = crestAngles.map(({ az, el }) => {
            const p = evalVinylHeadPoint(L.headH, az, el, 0.072 * S);
            return [p[0], p[1] + headCenterY, p[2]];
        });
        const plumeRadii = [0.024 * S, 0.034 * S, 0.040 * S, 0.042 * S, 0.038 * S, 0.032 * S, 0.026 * S, 0.018 * S];
        const plumeGeo = makeTaperedTube(plumePts, plumeRadii, 20, 8, { profile: 'blade_lock', aspect: 1.85, widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helmet_trimmed_crest_plume', plumeGeo, matCloth)));
        plumeGeo.dispose();

        const trimSpinePts = crestAngles.map(({ az, el }) => {
            const p = evalVinylHeadPoint(L.headH, az, el, 0.104 * S);
            return [p[0], p[1] + headCenterY, p[2]];
        });
        const trimSpineGeo = makeTaperedTube(trimSpinePts, 0.011 * S, 18, 6, { profile: 'rect', aspect: 1.2, widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helmet_crest_trim_band', trimSpineGeo, matCrestTrim)));
        trimSpineGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earBossPos = evalVinylHeadPoint(L.headH, sgn * 84, 8, 0.028 * S);
            const earBossGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
            earBossGeo.scale(0.55, 1.0, 1.0);
            const earBoss = makeMesh(`helmet_ear_boss_${sgn > 0 ? 'l' : 'r'}`, earBossGeo, matIron, false);
            earBoss.position.set(earBossPos[0], earBossPos[1] + headCenterY, earBossPos[2]);
            trunk.headPivot.add(earBoss);
            earBossGeo.dispose();
        }

        if (headgearStyle === 'visored_murmillo') {
            const visorPivotOffset = [0, 0.04 * S, 0.04 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOffset[0], headCenterY + visorPivotOffset[1], visorPivotOffset[2]
            ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] } });
            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'tactical_armored', keelRidge: 0.018 * S, pivotOrigin: visorPivotOffset
            }), 0.14);
            const visorMesh = markNamedPart(makeMesh('gladiator_murmillo_visor', visorGeo, matIron));
            visorPivot.add(visorMesh);
            visorGeo.dispose();
        }
    }

    const legLimitsScale = roleProfile.limitsScale || 0.78;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperWrapGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.25, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`manica_upper_${side}`, upperWrapGeo, side === 'l' ? matBronze : matLeather));
        upperWrapGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`manica_bracer_${side}`, bracerGeo, side === 'l' ? matBronze : matLeather)));
        bracerGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.74, yEndFrac: 0.92, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristTrimGeo, matIron));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const showPauldron = (side === 'l' && pauldronsTier >= 2) || (side === 'r' && pauldronsTier >= 3);
        if (showPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = (side === 'l' ? 0.145 : 0.125) * S * (0.88 + pauldronsTier * 0.09);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`galerus_pauldron_${side}`, pGeo, matBronze));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                const finGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.125 * S, 0.018 * S, 2.4 / S, 1.2 / S, { oval: 0.65 }), 0.12);
                const finMesh = markNamedPart(makeMesh('galerus_neck_shield_l', finGeo, matBronze));
                finMesh.rotation.set(0, Math.PI * 0.5, -0.22);
                finMesh.position.set(0.048 * S, 0.085 * S, 0);
                pPivot.add(finMesh);
                finGeo.dispose();

                const finTrimGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.088 * S, 0.006 * S, 2, 2.5);
                const finTrim = makeMesh('galerus_shield_trim_l', finTrimGeo, matIron);
                finTrim.position.set(0.054 * S, 0.085 * S, 0);
                pPivot.add(finTrim);
                finTrimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.057 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * legLimitsScale), Math.round(36 * legLimitsScale)], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_ocrea_${side}`, greaveGeo, matBronze)));
        greaveGeo.dispose();

        const kneeCopGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.085 * S, 0.078 * S, 0.018 * S, 4.5 / S, 3.0 / S, { oval: 0.8 }), 0.12);
        const kneeCop = makeMesh(`knee_cop_${side}`, kneeCopGeo, matIron);
        kneeCop.position.set(0, -0.02 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeCop);
        kneeCopGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, -0.02 * S], [0.25, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_gladiator_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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