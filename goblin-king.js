// Asset: goblin_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Goblin King boss character with hybrid soft-rigging, jagged crown/war helm/mohawk, articulated ears, royal cape, and 6-channel facial morphs.

export const meta = {
    id: 'goblin_king',
    name: 'Goblin King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'king', 'orc_monster', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_tyrant', options: ['swamp_tyrant', 'iron_warlord', 'crimson_usurper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'jagged_crown', options: ['jagged_crown', 'war_helm', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Swamp Tyrant',
            values: { colorway: 'swamp_tyrant', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'jagged_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scrap Raider',
            values: { colorway: 'swamp_tyrant', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Overlord',
            values: { colorway: 'iron_warlord', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'jagged_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Usurper',
            values: { colorway: 'crimson_usurper', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Iron Warlord',
            values: { colorway: 'iron_warlord', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['goblin_scepter_mace', 'goblin_war_shield', 'goblin_throne_chair', 'dungeon_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, makeBonePivot, makeMat, makeMesh,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_tyrant', 'iron_warlord', 'crimson_usurper'], 'swamp_tyrant');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['jagged_crown', 'war_helm', 'bare_mohawk'], 'jagged_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        swamp_tyrant: {
            skin: '#6B8E4E', tunic: '#8C2D3B', fur: '#DCD2C2', leather: '#4F3420',
            metal: '#454E5A', gold: '#D4A24C', hair: '#2B2624', bone: '#E8DEC8', gem: '#FF9E2C'
        },
        iron_warlord: {
            skin: '#5B7A4A', tunic: '#2D4B4E', fur: '#BDB8B0', leather: '#3C291C',
            metal: '#6A7482', gold: '#C9963B', hair: '#262A34', bone: '#DDD4BE', gem: '#00E5FF'
        },
        crimson_usurper: {
            skin: '#7A5B44', tunic: '#4D1F3A', fur: '#C9BAA4', leather: '#30221E',
            metal: '#383E48', gold: '#E0B04F', hair: '#252026', bone: '#E6D8C0', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.swamp_tyrant;
    const gemHex = resolveHex(accentColor, pal.gem);
    const hasRoyalCape = headgearStyle !== 'bare_mohawk';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rEye: 0.068 * 0.42 * S,
        rNeckTop: 0.058 * S,
        rNeckBot: 0.066 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_goblin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_goblin_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.22 });
    const matGold = makeMat('mat_goblin_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_goblin_bone', 'secondary_trim', { color: pal.bone, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone' });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_goblin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B1F1A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.24, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.28, cy - h * 0.14);
        ctx.lineTo(cx - w * 0.10, cy - h * 0.02);
        ctx.lineTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.10, cy - h * 0.02);
        ctx.lineTo(cx + w * 0.28, cy - h * 0.14);
        ctx.lineTo(cx + w * 0.24, cy + h * 0.16);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.03, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_tyrant;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_tunic) matByName.mat_goblin_tunic.color.set(p.tunic);
        if (matByName.mat_goblin_fur) matByName.mat_goblin_fur.color.set(p.fur);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.metal);
        if (matByName.mat_goblin_gold) matByName.mat_goblin_gold.color.set(p.gold);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_bone) matByName.mat_goblin_bone.color.set(p.bone);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.28);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.88,
        hipFlare: 1.08
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_royal_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestCuirass = markNamedPart(makeMesh('goblin_chest_cuirass', cuirassGeo, matMetal));
    chestCuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestCuirass);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 1, 2.0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const beltStudAngles = [-1.15, -0.58, 0.58, 1.15, 2.35, -2.35];
    for (let i = 0; i < beltStudAngles.length; i++) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.098 * S, beltStudAngles[i], 0.003 * S);
        const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.014 * S, 8);
        const stud = makeMesh(`belt_stud_${i + 1}`, studGeo, matGold, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -beltStudAngles[i]);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const tabardGeo = makeRoundedBox(0.115 * S, 0.19 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.86);
    const tabardMesh = makeMesh('goblin_front_tabard', tabardGeo, matTunic);
    tabardMesh.position.set(0, -0.055 * S, hipSlice.rz + 0.036 * S);
    tabardMesh.rotation.x = -0.10;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.122 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('goblin_tabard_trim', tabardTrimGeo, matGold);
    tabardTrim.position.set(0, -0.135 * S, hipSlice.rz + 0.044 * S);
    tabardTrim.rotation.x = -0.10;
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const chestMedGeo = makeLatheProfile([
        [0, -0.008 * S],
        [0.058 * S, -0.008 * S],
        [0.062 * S, 0.0],
        [0.056 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 18);
    const chestMed = makeMesh('chest_royal_medallion', chestMedGeo, matGold);
    chestMed.rotation.x = Math.PI * 0.5;
    chestMed.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMed);
    chestMedGeo.dispose();
    mountSurfaceDecal('goblin_chest_crest', chestMed, matCrestDecal, [0.098 * S, 0.098 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.64, L.torsoH * 0.92, 0.01 * S],
        [L.torsoW * 0.46, 0.115 * S, 0.03 * S],
        { inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.046 * S, strapThick: 0.012 * S }
    );
    const bandolier = markNamedPart(makeMesh('goblin_bandolier', strapGeo, matLeather));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.52, 0.018 * S);
    const pouchBodyGeo = makeRoundedBox(0.072 * S, 0.092 * S, 0.062 * S, 0.024 * S, 2, 2.3, 0.82);
    const pouchBody = markNamedPart(makeMesh('royal_loot_pouch', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
    pouchBody.rotation.z = 0.18;
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    const pouchRing = makeMesh('royal_pouch_clasp', pouchRingGeo, matGold, false);
    pouchRing.position.set(pouchPos[0] - 0.006 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    pouchRing.rotation.x = Math.PI * 0.5;
    trunk.torsoPivot.add(pouchRing);
    pouchRingGeo.dispose();

    const furPts = [];
    const furRads = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const fx = Math.sin(a) * (L.torsoW * 0.44);
        const fz = Math.cos(a) * (L.torsoD * 0.46);
        const fy = trunk.toUpperTorsoY(L.torsoH - 0.018 * S + Math.cos(a) * 0.012 * S);
        furPts.push([fx, fy, fz]);
        furRads.push((0.036 + 0.008 * Math.abs(Math.sin(a * 3))) * S);
    }
    const furCollarGeo = makeTaperedTube(furPts, furRads, 28, 10, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('royal_fur_collar', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(L.rNeckTop, L.rNeckBot, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: gemHex,
            pupilShape: 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });

        const browGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.2);
        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.004 * S);
        const browMesh = makeMesh(`goblin_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.14, sgn * 0.28, -sgn * 0.28);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 86, 4, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-24, 18], z: [-18, 28] } : { y: [-18, 24], z: [-28, 18] }
        });
        const earGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [sgn * 0.085 * S, 0.026 * S, -0.024 * S],
                [sgn * 0.165 * S, 0.058 * S, -0.056 * S],
                [sgn * 0.225 * S, 0.084 * S, -0.082 * S]
            ],
            [0.036 * S, 0.032 * S, 0.019 * S, 0.005 * S],
            14,
            10,
            { profile: 'blade_lock', aspect: 0.56, widthHint: [0, 1, 0] }
        );
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            for (let k = 0; k < 2; k++) {
                const ringGeo = new THREE.TorusGeometry((0.018 - k * 0.003) * S, 0.0042 * S, 8, 14);
                const ring = makeMesh(`goblin_ear_ring_${k + 1}`, ringGeo, matGold, false);
                ring.position.set((0.115 + k * 0.032) * S, (0.028 + k * 0.012) * S, (-0.036 - k * 0.012) * S);
                ring.rotation.set(0.2, 0.35, 0.25);
                earPivot.add(ring);
                ringGeo.dispose();
            }
        }
    }

    if (headgearStyle === 'jagged_crown') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const crownGroup = makeGroup('goblin_crown_assembly');
        crownGroup.position.set(0, L.headH * 0.85, -0.005 * S);
        crownGroup.rotation.set(-0.08, 0, -0.10);
        trunk.headPivot.add(crownGroup);

        const rCrownIn = 0.148 * S;
        const rCrownOut = 0.172 * S;
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCrownIn, 0.0],
            [rCrownOut, 0.0],
            [rCrownOut + 0.008 * S, 0.056 * S],
            [rCrownIn + 0.004 * S, 0.056 * S],
            [rCrownIn, 0.0]
        ], 24), 0.14);
        crownGroup.add(markNamedPart(makeMesh('goblin_crown_band', crownBandGeo, matGold)));
        crownBandGeo.dispose();

        const crownCapGeo = makeLatheProfile([
            [0, 0.012 * S],
            [rCrownIn + 0.002 * S, 0.012 * S],
            [rCrownIn * 0.92, 0.068 * S],
            [rCrownIn * 0.45, 0.095 * S],
            [0, 0.102 * S]
        ], 18);
        crownGroup.add(makeMesh('goblin_crown_cushion', crownCapGeo, matTunic));
        crownCapGeo.dispose();

        const spikeCount = 7;
        for (let i = 0; i < spikeCount; i++) {
            const ang = (i / spikeCount) * Math.PI * 2;
            const isFront = i === 0;
            const spikeH = (isFront ? 0.135 : (0.082 + (i % 2) * 0.024)) * S;
            const spikeGeo = makeFaceted(makeRoundedBox(0.036 * S, spikeH, 0.020 * S, 0.005 * S, 1, 2.0, 0.22));
            const spike = makeMesh(`crown_spike_${i + 1}`, spikeGeo, matGold);
            const rPos = rCrownOut - 0.004 * S;
            spike.position.set(Math.sin(ang) * rPos, 0.044 * S + spikeH * 0.42, Math.cos(ang) * rPos);
            spike.rotation.y = ang;
            spike.rotation.x = 0.12;
            crownGroup.add(spike);
            spikeGeo.dispose();
        }

        const crownGemGeo = makeFaceted(makeRoundedBox(0.040 * S, 0.052 * S, 0.022 * S, 0.008 * S, 1, 2.0));
        const crownGem = makeMesh('crown_center_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, 0.048 * S, rCrownOut + 0.010 * S);
        crownGroup.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'war_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 0.022 * S,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 18,
            cheekDropDeg: 22,
            browPeak: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('goblin_war_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.036 * S);
        const browGemGeo = makeFaceted(makeRoundedBox(0.036 * S, 0.044 * S, 0.020 * S, 0.007 * S, 1, 2.0));
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 52, 42, 0.012 * S);
            const hornGeo = makeTaperedTube(
                [
                    [0, 0, 0],
                    [sgn * 0.068 * S, 0.044 * S, 0.018 * S],
                    [sgn * 0.118 * S, 0.105 * S, 0.048 * S],
                    [sgn * 0.095 * S, 0.165 * S, 0.072 * S]
                ],
                [0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S],
                14,
                10
            );
            const horn = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone);
            horn.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matGold });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const browStudPt = evalVinylHeadPoint(L.headH, -18, 22, 0.004 * S);
        const scarPlateGeo = makeRoundedBox(0.046 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const scarPlate = makeMesh('goblin_brow_clasp', scarPlateGeo, matGold);
        scarPlate.position.set(browStudPt[0], browStudPt[1] + L.headH * 0.46, browStudPt[2]);
        scarPlate.rotation.set(0.1, -0.25, 0.22);
        trunk.headPivot.add(scarPlate);
        scarPlateGeo.dispose();
    }

    const limitsScale = roleProfile.limitsScale || 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.062 * S,
            rJoint: 0.052 * S,
            rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armbandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.62,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armbandGeo, matGold));
        armbandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        const bracerStudGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.2);
        const bracerStud = makeMesh(`bracer_clasp_${side}`, bracerStudGeo, matGold, false);
        bracerStud.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.48, 0.012 * S);
        arm.lowerAttachFrame.add(bracerStud);
        bracerStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    kind: 'skinned_bone',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pOff = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, {
                rot: [-Math.PI * 0.5, 0, -sgn * 0.42],
                pos: [sgn * 0.044 * S, 0.024 * S, 0]
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.14);
            pOff.add(markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal)));
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.88, 0.022 * S, 0.026 * S, 0.006 * S, 2, 2.3);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matGold);
            trimMesh.position.set(0, -pH * 0.36, 0.010 * S);
            pOff.add(trimMesh);
            trimGeo.dispose();

            const spikeOffsets = pauldronsTier >= 3 ? [-0.032 * S, 0, 0.032 * S] : [0];
            for (let k = 0; k < spikeOffsets.length; k++) {
                const sH = (k === 1 || spikeOffsets.length === 1 ? 0.072 : 0.052) * S;
                const spGeo = makeFaceted(makeRoundedBox(0.024 * S, 0.024 * S, sH, 0.005 * S, 1, 2.0, 0.25));
                const spMesh = makeMesh(`pauldron_spike_${side}_${k + 1}`, spGeo, matBone);
                spMesh.position.set(spikeOffsets[k], 0.010 * S, sH * 0.45 + 0.012 * S);
                pOff.add(spMesh);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * limitsScale), Math.round(36 * limitsScale)], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, 0.042 * S, 0.018 * S, 2, 2.3), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeGuard.position.set(0, -0.020 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasRoyalCape) {
        buildHumanoidCape(torsoSpec, trunk, matTunic, {
            scale: S,
            style: 'full_cape',
            length: 0.66 * S,
            topWidth: L.torsoW * 0.92,
            bottomWidthRatio: 1.38,
            flareZ: -0.10 * S,
            claspMat: matGold,
            shoulderStrap: true
        });
    } else {
        const packGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.13 * S, 0.045 * S, 2, 2.3, 0.92);
        const packMesh = markNamedPart(makeMesh('goblin_loot_pack', packGeo, matLeather));
        packMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.068 * S));
        trunk.upperTorsoHost.add(packMesh);
        packGeo.dispose();

        const packRimGeo = makeRoundedBox(0.255 * S, 0.036 * S, 0.142 * S, 0.012 * S, 2, 2.4);
        const packRim = makeMesh('goblin_loot_pack_rim', packRimGeo, matGold);
        packRim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.5 + 0.068 * S));
        trunk.upperTorsoHost.add(packRim);
        packRimGeo.dispose();

        const packGemGeo = makeFaceted(makeRoundedBox(0.038 * S, 0.038 * S, 0.022 * S, 0.008 * S, 1, 2.0));
        const packGem = makeMesh('goblin_loot_pack_gem', packGemGeo, matGem, false);
        packGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.138 * S));
        packGem.rotation.z = Math.PI * 0.25;
        trunk.upperTorsoHost.add(packGem);
        packGemGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_goblin_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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