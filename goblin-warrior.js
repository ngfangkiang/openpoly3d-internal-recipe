// Asset: goblin_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Orc/Goblin Vinyl Chibi Warrior (biped_humanoid, hybrid skinned limbs + articulated ears/pauldrons)
// Back Anchor: Scrap-Iron War-Pack & Bone Totem Rack | Hero Asymmetry: Diagonal Bandolier, Left Ear Hoops, Hip Pouch vs Bone Trophy

export const meta = {
    id: 'goblin_warrior',
    name: 'Goblin Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'orc', 'warrior', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_raider', options: ['swamp_raider', 'ironjaw_clan', 'ember_berserker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'spiked_helm', options: ['spiked_helm', 'mohawk_crest', 'war_bandana'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Swamp Raider',
            values: { colorway: 'swamp_raider', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'spiked_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scrap Runt',
            values: { colorway: 'swamp_raider', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'war_bandana', nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Ironjaw Warboss',
            values: { colorway: 'ironjaw_clan', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'spiked_helm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Berserker',
            values: { colorway: 'ember_berserker', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'mohawk_crest', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clan Skirmisher',
            values: { colorway: 'ironjaw_clan', accentColor: '#3FB950', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'mohawk_crest', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['goblin_jagged_cleaver', 'spiked_wood_buckler', 'war_horn_totem', 'dungeon_watch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_raider', 'ironjaw_clan', 'ember_berserker'], 'swamp_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['spiked_helm', 'mohawk_crest', 'war_bandana'], 'spiked_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_raider: {
            skin: '#6B9B4E', skinShade: '#4E7A38', tunic: '#7D352B', leather: '#5A3A22',
            metal: '#5E6670', brass: '#D4A24C', bone: '#E6DCC8', hair: '#2B2624', gem: '#FF9E2C'
        },
        ironjaw_clan: {
            skin: '#5B8452', skinShade: '#42663C', tunic: '#3D4858', leather: '#433126',
            metal: '#8A94A0', brass: '#C89B4B', bone: '#EFE7D8', hair: '#262A34', gem: '#3FB950'
        },
        ember_berserker: {
            skin: '#7A9642', skinShade: '#5A702E', tunic: '#9B2C2C', leather: '#3B2820',
            metal: '#3A414A', brass: '#E2A43B', bone: '#DDD0B8', hair: '#3A1E1E', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_raider;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.044 * S,
        earLen: 0.24 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matSkinShade = makeMat('mat_goblin_skin_shade', 'organic_skin', { color: pal.skinShade, roughness: 0.50, metalness: 0.02, aoMode: 'warm' });
    const matTunic = makeMat('mat_goblin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_goblin_bone', 'stone_mineral', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const decalClanEmblem = makeCanvasDecal('decal_clan_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B221E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.20, cy - h * 0.12);
        ctx.lineTo(cx, cy - h * 0.26);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.18);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.11, cy - h * 0.04);
        ctx.lineTo(cx - w * 0.03, cy - h * 0.01);
        ctx.lineTo(cx - w * 0.09, cy + h * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.11, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.03, cy - h * 0.01);
        ctx.lineTo(cx + w * 0.09, cy + h * 0.05);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_raider;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_skin_shade) matByName.mat_goblin_skin_shade.color.set(p.skinShade);
        if (matByName.mat_goblin_tunic) matByName.mat_goblin_tunic.color.set(p.tunic);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.metal);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_bone) matByName.mat_goblin_bone.color.set(p.bone);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.22);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinFrontGeo = makeRoundedBox(0.13 * S, 0.17 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.82);
    const loinFront = makeMesh('loin_flap_front', loinFrontGeo, matTunic);
    loinFront.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.008 * S);
    loinFront.rotation.x = -0.10;
    trunk.hipsPivot.add(loinFront);
    loinFrontGeo.dispose();

    const loinBackGeo = makeRoundedBox(0.15 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.86);
    const loinBack = makeMesh('loin_flap_back', loinBackGeo, matTunic);
    loinBack.position.set(0, -0.022 * S, -(pelvisD * 0.5 + 0.008 * S));
    loinBack.rotation.x = 0.10;
    trunk.hipsPivot.add(loinBack);
    loinBackGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.92, {
        clearance: 0.013 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestPlateGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.019 * S
    }), 0.10);
    const chestPlate = markNamedPart(makeMesh('goblin_chest_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const emblemSize = 0.105 * S;
    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.69, 0, 0.002 * S);
    const emblemMedallionGeo = makeLatheProfile([
        [0, 0], [emblemSize * 0.54, 0], [emblemSize * 0.54, 0.012 * S], [emblemSize * 0.48, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const emblemMedallion = makeMesh('chest_emblem_plate', emblemMedallionGeo, matBrass);
    emblemMedallion.rotation.x = Math.PI * 0.5;
    emblemMedallion.position.set(chestFrontPt[0], trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2] - 0.004 * S);
    trunk.upperTorsoHost.add(emblemMedallion);
    emblemMedallionGeo.dispose();
    mountSurfaceDecal('chest_emblem_decal', emblemMedallion, decalClanEmblem, [emblemSize * 0.86, emblemSize * 0.86], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.014 * S, 8);
    for (const [ang, yFrac] of [[-0.48, 0.82], [0.48, 0.82], [-0.42, 0.54], [0.42, 0.54]]) {
        const pt = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, ang, 0.001 * S);
        const rv = makeMesh(`chest_rivet_${ang > 0 ? 'l' : 'r'}_${Math.round(yFrac * 100)}`, rivetGeo, matBrass, false);
        rv.position.set(pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]);
        rv.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.upperTorsoHost.add(rv);
    }
    rivetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePt[0], bucklePt[1], bucklePt[2] + 0.010 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.065 * S, 0.088 * S, 0.082 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('belt_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPt[0] + 0.012 * S, pouchPt[1] - 0.015 * S, pouchPt[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_l_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPt[0] + 0.040 * S, pouchPt[1] - 0.008 * S, pouchPt[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const trophyPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.012 * S);
    const trophyBoneGeo = makeLatheProfile([
        [0, -0.055 * S], [0.016 * S, -0.048 * S], [0.010 * S, -0.025 * S],
        [0.009 * S, 0.025 * S], [0.017 * S, 0.048 * S], [0, 0.055 * S]
    ], 10);
    const trophyBone = makeMesh('hip_trophy_bone', trophyBoneGeo, matBone);
    trophyBone.position.set(trophyPt[0] - 0.014 * S, trophyPt[1] - 0.020 * S, trophyPt[2] + 0.015 * S);
    trophyBone.rotation.set(0.32, 0.12, 0.25);
    trunk.torsoPivot.add(trophyBone);
    trophyBoneGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, L.torsoD * 0.20],
        [-L.torsoW * 0.44, 0.11 * S, L.torsoD * 0.38],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S }
    );
    const bandolier = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    bandolierGeo.dispose();

    const backZ = -(L.torsoD * 0.5 + 0.046 * S);
    const backPackGeo = makeRoundedBox(0.21 * S, 0.20 * S, 0.095 * S, 0.024 * S, 2, 2.35);
    const backPack = markNamedPart(makeMesh('back_war_pack', backPackGeo, matLeather));
    backPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backZ);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    const backPlateGeo = makeRoundedBox(0.16 * S, 0.13 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const backPlate = makeMesh('back_pack_iron_plate', backPlateGeo, matMetal);
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backZ - 0.045 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -0.125 * S], [0.036 * S, -0.120 * S], [0.040 * S, 0], [0.036 * S, 0.120 * S], [0, 0.125 * S]
    ], 12);
    const bedroll = makeMesh('back_pack_bedroll', bedrollGeo, matTunic);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.82), backZ - 0.008 * S);
    trunk.upperTorsoHost.add(bedroll);
    bedrollGeo.dispose();

    const totemPoleGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.30 * S, 8);
    const totemPole = makeMesh('back_totem_pole', totemPoleGeo, matBone);
    totemPole.position.set(0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.88), backZ - 0.015 * S);
    totemPole.rotation.set(-0.18, 0, -0.14);
    trunk.upperTorsoHost.add(totemPole);
    totemPoleGeo.dispose();

    const totemGemGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.4);
    const totemGem = makeMesh('back_totem_gem', totemGemGeo, matGem, false);
    totemGem.position.set(0.088 * S, trunk.toUpperTorsoY(L.torsoH * 1.18), backZ - 0.042 * S);
    totemGem.rotation.y = Math.PI * 0.25;
    trunk.upperTorsoHost.add(totemGem);
    totemGemGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.072 * S, 0, Math.cos(a) * 0.070 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 24, 8, { closed: true });
    const collarMesh = makeMesh('neck_iron_collar', collarGeo, matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 10, 7, 0.006 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 34, 15, 0.005 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + headCenterY, bInner[2]],
            [bOuter[0], bOuter[1] + headCenterY, bOuter[2]]
        ], [0.014 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkinShade));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, nose: matSkinShade, lip: matSkinShade, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earRoot[0], earRoot[1] + headCenterY, earRoot[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-20, 25], z: [-18, 22] } : { y: [-25, 20], z: [-22, 18] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.42, 0.025 * S, -0.018 * S],
            [sgn * L.earLen * 0.80, 0.056 * S, -0.042 * S],
            [sgn * L.earLen, 0.072 * S, -0.058 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.036 * S, 0.032 * S, 0.019 * S, 0.005 * S], 12, 10, {
            profile: 'blade_lock', aspect: 1.55, widthHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const innerEarGeo = makeTaperedTube([
            [sgn * 0.020 * S, 0.002 * S, 0.010 * S],
            [sgn * L.earLen * 0.56, 0.034 * S, -0.014 * S],
            [sgn * L.earLen * 0.80, 0.052 * S, -0.034 * S]
        ], [0.016 * S, 0.014 * S, 0.004 * S], 8, 8);
        earPivot.add(makeMesh(`goblin_ear_inner_${side}`, innerEarGeo, matSkinShade, false));
        innerEarGeo.dispose();

        if (side === 'l') {
            for (const [idx, frac] of [0.46, 0.66].entries()) {
                const rRing = 0.017 * S;
                const ringGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 8, 14);
                const ringMesh = makeMesh(`ear_ring_l_${idx + 1}`, ringGeo, matBrass, false);
                ringMesh.position.set(L.earLen * frac, 0.012 * S + frac * 0.035 * S, -0.015 * S - frac * 0.022 * S);
                ringMesh.rotation.y = Math.PI * 0.35;
                earPivot.add(ringMesh);
                ringGeo.dispose();
            }
        }
    }

    if (headgearStyle === 'spiked_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, browPeak: 0.014 * S, browOverhang: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('goblin_spiked_helm', helmGeo, matMetal));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 90, 0.014 * S);
        const spikeGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.026 * S, 0.018 * S], [0.012 * S, 0.068 * S], [0, 0.115 * S]
        ], 12);
        const helmSpike = makeMesh('helm_top_spike', spikeGeo, matBrass);
        helmSpike.position.set(0, headCenterY + crownPt[1] - 0.008 * S, -0.008 * S);
        trunk.headPivot.add(helmSpike);
        spikeGeo.dispose();

        const browStudGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 8);
        for (const az of [-28, 0, 28]) {
            const bPt = evalVinylHeadPoint(L.headH, az, 26, 0.024 * S);
            const stud = makeMesh(`helm_brow_stud_${az}`, browStudGeo, matBrass, false);
            stud.position.set(bPt[0], headCenterY + bPt[1], bPt[2]);
            stud.rotation.set(Math.PI * 0.5, 0, -az * Math.PI / 180);
            trunk.headPivot.add(stud);
        }
        browStudGeo.dispose();
    } else if (headgearStyle === 'mohawk_crest') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        const circletPts = [];
        for (let i = 0; i < 18; i++) {
            const az = -180 + (i / 18) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            circletPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('war_brow_circlet', circletGeo, matMetal)));
        circletGeo.dispose();
    } else {
        const spiky = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
        spiky.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(spiky.group);

        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const az = -180 + (i / 20) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.014 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.8 });
        trunk.headPivot.add(markNamedPart(makeMesh('war_bandana_wrap', bandGeo, matTunic)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 22, 0.016 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.040 * S, 0.036 * S, 0.012 * S, 2, 2.3);
        const knotMesh = makeMesh('bandana_rear_knot', knotGeo, matTunic);
        knotMesh.position.set(knotPt[0], headCenterY + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailGeo = makeTaperedTube([
                [knotPt[0] + sgn * 0.012 * S, headCenterY + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.048 * S, headCenterY + knotPt[1] - 0.065 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sgn * 0.072 * S, headCenterY + knotPt[1] - 0.145 * S, knotPt[2] - 0.068 * S]
            ], [0.014 * S, 0.017 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matTunic));
            tailGeo.dispose();
        }
    }

    const pSpikeGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.012 * S, 0.024 * S], [0, 0.068 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.041 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_strap_${side}`, bicepCuffGeo, matLeather));
        bicepCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, side === 'l' ? matMetal : matLeather)));
        bracerGeo.dispose();

        const wristRingGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.022 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_band_${side}`, wristRingGeo, matBrass, false));
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l' || pauldronsTier >= 3) {
                const sp1 = makeMesh(`pauldron_spike_${side}_1`, pSpikeGeo, matBone);
                sp1.position.set(sgn * (pW * 0.42), 0.044 * S, 0.022 * S);
                sp1.rotation.set(0.24, 0, -sgn * 0.52);
                pPivot.add(sp1);

                const sp2 = makeMesh(`pauldron_spike_${side}_2`, pSpikeGeo, matBone);
                sp2.position.set(sgn * (pW * 0.42), 0.044 * S, -0.022 * S);
                sp2.rotation.set(-0.24, 0, -sgn * 0.52);
                pPivot.add(sp2);
            }

            if (pauldronsTier >= 3) {
                const pUpperGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.76, pH * 0.72, 0.018 * S, 2.5 / Math.max(0.05, pW * 0.76), 1.3 / Math.max(0.05, pH * 0.72), { oval: 0.76 }), 0.10);
                const pUpper = makeMesh(`pauldron_tier3_${side}`, pUpperGeo, matBrass);
                pUpper.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
                pUpper.position.set(sgn * (pW * 0.24), 0.048 * S, 0);
                pPivot.add(pUpper);
                pUpperGeo.dispose();
            }
        }
    }
    pSpikeGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const kneePadGeo = makeRoundedBox(0.062 * S, 0.058 * S, 0.032 * S, 0.014 * S, 2, 2.3);
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matBrass, false);
        kneePad.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matHair, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.02 * S, -0.02 * S], [0.25, 0, 0.18], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, faceRes?.jawPivot ? -0.01 * S : headCenterY - 0.08 * S, L.headRz * 0.95], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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