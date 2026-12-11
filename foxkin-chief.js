// Asset: foxkin_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi + Hybrid Soft-Rigging
// Features: Articulated fox ears, skinned bushy tail, ceremonial haori & bandolier, totem headgear, 6-channel facial morphs

export const meta = {
    id: 'foxkin_chief',
    name: 'Foxkin Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'foxkin', 'chief', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_clan', options: ['crimson_clan', 'arctic_elder', 'shadow_kitsune'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'chief_crown', options: ['chief_crown', 'feather_crest', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Clan Chief', values: { colorway: 'crimson_clan', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'chief_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Foxkin Scout', values: { colorway: 'crimson_clan', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arctic High Elder', values: { colorway: 'arctic_elder', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'chief_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Shadow Kitsune', values: { colorway: 'shadow_kitsune', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'feather_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plumed War Chief', values: { colorway: 'arctic_elder', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'feather_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['foxkin_totem_staff', 'kitsune_spirit_mask', 'tribal_drum_altar', 'foxkin_watch_lodge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_clan', 'arctic_elder', 'shadow_kitsune'], 'crimson_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['chief_crown', 'feather_crest', 'none'], 'chief_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_clan: {
            fur: '#D96B27', furCream: '#F5E6CE', tunic: '#B8323B', leather: '#4E3220',
            brass: '#D4A24C', bone: '#E8DFCE', hair: '#2E221D', feather: '#C93B4B', gem: '#FF9E2C'
        },
        arctic_elder: {
            fur: '#DDE6EE', furCream: '#F7FAFD', tunic: '#2D4F8C', leather: '#323946',
            brass: '#D6C28A', bone: '#EAE5D8', hair: '#3A4352', feather: '#48A9E6', gem: '#48D6FF'
        },
        shadow_kitsune: {
            fur: '#3A3548', furCream: '#DDD8E6', tunic: '#7D2948', leather: '#25232E',
            brass: '#C99A49', bone: '#DED8CE', hair: '#23202B', feather: '#B83B68', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_clan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tailLen: 0.56 * S, earLen: 0.20 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.50, metalness: 0.02, aoMode: 'warm' });
    const matFurCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.furCream, roughness: 0.52, metalness: 0.02, aoMode: 'warm' });
    const matTunic = makeMat('mat_chief_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_chief_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_chief_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBone = makeMat('mat_chief_bone', 'primary_surface', { color: pal.bone, roughness: 0.64, metalness: 0.03, microKind: 'horn_bone' });
    const matHair = makeMat('mat_chief_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_chief_feather', 'cloth_accent', { color: pal.feather, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_spirit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_fox_clan_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B201C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(cx, cy + h * 0.26);
        ctx.lineTo(cx - w * 0.23, cy - h * 0.02);
        ctx.lineTo(cx - w * 0.18, cy - h * 0.28);
        ctx.lineTo(cx - w * 0.05, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.05, cy - h * 0.12);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.23, cy - h * 0.02);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B201C';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.12, cy - h * 0.01);
        ctx.lineTo(cx - w * 0.04, cy + h * 0.03);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.12, cy - h * 0.01);
        ctx.lineTo(cx + w * 0.04, cy + h * 0.03);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.05, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.furCream);
        if (matByName.mat_chief_tunic) matByName.mat_chief_tunic.color.set(p.tunic);
        if (matByName.mat_chief_leather) matByName.mat_chief_leather.color.set(p.leather);
        if (matByName.mat_chief_brass) matByName.mat_chief_brass.color.set(p.brass);
        if (matByName.mat_chief_bone) matByName.mat_chief_bone.color.set(p.bone);
        if (matByName.mat_chief_hair) matByName.mat_chief_hair.color.set(p.hair);
        if (matByName.mat_chief_feather) matByName.mat_chief_feather.color.set(p.feather);
        if (matByName.mat_spirit_gem) {
            matByName.mat_spirit_gem.color.set(g);
            setDayEmissive(matByName.mat_spirit_gem, g, 0.28);
            setNightEmissive(matByName.mat_spirit_gem, g, 1.45);
        }
        if (matByName.mat_fox_clan_crest) {
            setNightEmissive(matByName.mat_fox_clan_crest, g, 0.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFurCream));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 34, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_haori_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_obi_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('chief_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const corePivot = makeBonePivot('core_pivot', trunk.torsoPivot, [bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGemGeo = makeLatheProfile([[0, -0.022 * S], [0.020 * S, 0], [0, 0.022 * S]], 8, [1, 1, 0.65]);
    corePivot.add(markNamedPart(makeMesh('chief_spirit_core', coreGemGeo, matGem, false)));
    coreGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.72, L.torsoH * 0.90, 0.01 * S],
        [-torsoSpec.evalOuterAtY(0.10 * S).rx * 0.88, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('chief_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const charmPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.42, 0.016 * S);
    const charmGeo = makeLatheProfile([[0, -0.008 * S], [0.024 * S, -0.006 * S], [0.026 * S, 0.006 * S], [0, 0.008 * S]], 12);
    const charmMesh = makeMesh('bandolier_totem_charm', charmGeo, matBrass);
    charmMesh.rotation.set(Math.PI * 0.5, 0.38, 0);
    charmMesh.position.set(charmPos[0], charmPos[1], charmPos[2]);
    trunk.torsoPivot.add(charmMesh);
    charmGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.48, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.072 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_totem_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.055 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.030 * S, pouchPos[1] - 0.042 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.012 * S);
    const rCrest = 0.078 * S;
    const backDiscGeo = makeLatheProfile([[0, -0.010 * S], [rCrest, -0.008 * S], [rCrest * 0.96, 0.010 * S], [0, 0.012 * S]], 16);
    const backDisc = markNamedPart(makeMesh('back_clan_medallion', backDiscGeo, matBrass));
    backDisc.rotation.set(-Math.PI * 0.5, 0, 0);
    backDisc.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();
    mountSurfaceDecal('back_clan_crest_decal', backDisc, matClanDecal, [rCrest * 1.72, rCrest * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: backDisc
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.052 * S, -0.028 * S], [0.118 * S, -0.024 * S], [0.132 * S, 0.004 * S],
        [0.106 * S, 0.030 * S], [0.054 * S, 0.026 * S]
    ], 16, [1.08, 1.0, 0.96]);
    const furCollar = markNamedPart(makeMesh('chief_fur_collar', collarGeo, matFurCream));
    furCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0.008 * S);
    trunk.upperTorsoHost.add(furCollar);
    collarGeo.dispose();

    const rBead = 0.016 * S;
    for (let i = -2; i <= 2; i++) {
        const ang = i * 0.34;
        const beadGeo = new THREE.SphereGeometry(i === 0 ? rBead * 1.25 : rBead, 8, 6);
        const bead = makeMesh(`collar_bead_${i + 2}`, beadGeo, i === 0 ? matBrass : matBone);
        bead.position.set(
            Math.sin(ang) * 0.118 * S,
            trunk.toUpperTorsoY(L.torsoH - 0.028 * S - Math.cos(ang) * 0.012 * S),
            Math.cos(ang) * 0.114 * S + 0.012 * S
        );
        trunk.upperTorsoHost.add(bead);
        beadGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.032 * L.headH, 8, 6);
        blushGeo.scale(1.4, 0.72, 0.35);
        const blush = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -15, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const cStart = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.012 * S);
        const cMid = [cStart[0] + sgn * 0.052 * S, cStart[1] - 0.010 * S, cStart[2] - 0.012 * S];
        const cTip = [cStart[0] + sgn * 0.088 * S, cStart[1] - 0.028 * S, cStart[2] - 0.034 * S];
        const tuftGeo = makeTaperedTube([cStart, cMid, cTip], [0.030 * S, 0.022 * S, 0.005 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const tuft = makeMesh(`fox_cheek_tuft_${side}`, tuftGeo, matFurCream);
        tuft.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(tuft);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFurCream, nose: matHair, lip: matLeather
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 50, 52, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-20, 20] }
        });
        const ePts = [
            [0, -0.012 * S, 0],
            [sgn * 0.036 * S, L.earLen * 0.48, 0.006 * S],
            [sgn * 0.068 * S, L.earLen, -0.010 * S]
        ];
        const earOuterGeo = makeTaperedTube(ePts, [0.056 * S, 0.044 * S, 0.008 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.62, widthHint: [sgn * 0.4, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`fox_ear_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[sgn * 0.004 * S, 0.014 * S, 0.016 * S], [sgn * 0.032 * S, L.earLen * 0.46, 0.020 * S], [sgn * 0.050 * S, L.earLen * 0.76, 0.008 * S]],
            [0.030 * S, 0.022 * S, 0.005 * S], 8, 6, { profile: 'blade_lock', aspect: 0.45, widthHint: [sgn * 0.4, 0, 1] }
        );
        earPivot.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matFurCream));
        earInnerGeo.dispose();

        const tipGeo = makeLatheProfile([[0, -0.016 * S], [0.020 * S, -0.012 * S], [0.014 * S, 0.014 * S], [0, 0.042 * S]], 8);
        const earTip = makeMesh(`fox_ear_tip_${side}`, tipGeo, matHair);
        earTip.position.set(sgn * 0.058 * S, L.earLen * 0.84, -0.007 * S);
        earTip.rotation.set(-0.08, 0, -sgn * 0.32);
        earPivot.add(earTip);
        tipGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 14);
            const earCuff = makeMesh('fox_ear_cuff_l', cuffGeo, matBrass);
            earCuff.position.set(sgn * 0.034 * S, L.earLen * 0.44, 0.004 * S);
            earCuff.rotation.set(Math.PI * 0.5, 0.25, -0.30);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle !== 'none') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (230 * i) / 12;
            const pt = evalVinylHeadPoint(L.headH, az, 34, 0.010 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.45, widthHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('chief_headband', bandGeo, headgearStyle === 'chief_crown' ? matBrass : matLeather)));
        bandGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 36, 0.018 * S);
        const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.14);
        const crestPlate = makeMesh('chief_brow_crest', crestPlateGeo, matBrass);
        crestPlate.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        crestPlate.rotation.set(-0.24, 0, 0);
        trunk.headPivot.add(crestPlate);
        crestPlateGeo.dispose();

        const browGemGeo = new THREE.OctahedronGeometry(0.016 * S, 0);
        const browGem = makeMesh('chief_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], browPt[1] + L.headH * 0.46 + 0.004 * S, browPt[2] + 0.012 * S);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'chief_crown') {
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const aRoot = evalVinylHeadPoint(L.headH, sgn * 24, 42, 0.012 * S);
                const aPts = [
                    [aRoot[0], aRoot[1] + L.headH * 0.46, aRoot[2]],
                    [aRoot[0] + sgn * 0.062 * S, aRoot[1] + L.headH * 0.46 + 0.075 * S, aRoot[2] + 0.028 * S],
                    [aRoot[0] + sgn * 0.105 * S, aRoot[1] + L.headH * 0.46 + 0.155 * S, aRoot[2] - 0.012 * S]
                ];
                const antlerGeo = makeTaperedTube(aPts, [0.016 * S, 0.012 * S, 0.005 * S], 10, 8);
                trunk.headPivot.add(makeMesh(`crown_antler_${side}`, antlerGeo, matBone));
                antlerGeo.dispose();

                const fGeo = makeFeatherGeo(0.14 * S, 0.042 * S, 0.008 * S, { side, droop: 0.02 * S, style: 'plume_phoenix' });
                const fMesh = makeMesh(`crown_feather_${side}`, fGeo, matFeather);
                fMesh.position.set(aRoot[0] + sgn * 0.012 * S, aRoot[1] + L.headH * 0.46 + 0.016 * S, aRoot[2] - 0.006 * S);
                fMesh.rotation.set(-1.12, sgn * 0.35, -sgn * 0.45);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        } else {
            const plumeRoot = evalVinylHeadPoint(L.headH, -62, 34, 0.014 * S);
            for (let i = 0; i < 3; i++) {
                const fLen = (0.16 - i * 0.022) * S;
                const fGeo = makeFeatherGeo(fLen, 0.040 * S, 0.008 * S, { side: 'r', droop: 0.024 * S, style: 'avian_organic' });
                const fMesh = makeMesh(`crest_plume_${i}`, fGeo, i === 1 ? matFurCream : matFeather);
                fMesh.position.set(plumeRoot[0], plumeRoot[1] + L.headH * 0.46, plumeRoot[2] - i * 0.012 * S);
                fMesh.rotation.set(-1.05 - i * 0.18, -0.55 - i * 0.12, 0.52 + i * 0.14);
                trunk.headPivot.add(fMesh);
                fGeo.dispose();
            }
        }
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.5 - 0.025 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 28], y: [-38, 38] }
    });
    const tailPts = [
        [0, 0, 0.01 * S],
        [0, -0.02 * S, -L.tailLen * 0.28],
        [0, 0.08 * S, -L.tailLen * 0.64],
        [0, 0.24 * S, -L.tailLen * 0.92],
        [0, 0.34 * S, -L.tailLen * 0.86]
    ];
    const tailRadii = [0.048 * S, 0.082 * S, 0.104 * S, 0.086 * S, 0.036 * S];
    const tailRig = makeSkinnedTube('fox_bushy_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 22], y: [-32, 32] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, -0.020 * S], [0.056 * S, -0.012 * S], [0.068 * S, 0.028 * S], [0.038 * S, 0.088 * S], [0, 0.135 * S]
    ], 10);
    const tailTip = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matFurCream));
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTip.rotation.set(0.35, 0, 0);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailBandGeo = new THREE.TorusGeometry(0.054 * S, 0.011 * S, 8, 14);
    const tailBand = makeMesh('tail_base_band', tailBandGeo, matBrass);
    tailBand.position.set(0, -0.005 * S, -0.055 * S);
    tailPivot.add(tailBand);
    tailBandGeo.dispose();

    const legLimitsScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.018 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matBrass));
        bracerTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.72, 0.020 * S, 0.11 * S, 0.008 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_fur_${side}`, trimGeo, matFurCream);
            pTrim.position.set(sgn * (pW * 0.22), 0.044 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.32);
            pPivot.add(pTrim);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const hornGeo = makeTaperedTube([
                    [sgn * (pW * 0.36), 0.034 * S, 0],
                    [sgn * (pW * 0.68), 0.068 * S, 0.010 * S],
                    [sgn * (pW * 0.88), 0.112 * S, -0.008 * S]
                ], [0.022 * S, 0.015 * S, 0.005 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, hornGeo, matBone));
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(38 * legLimitsScale), Math.round(38 * legLimitsScale)], y: [-20, 20], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.28, yEndFrac: 0.50, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFurCream));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.03 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.025 * S, pouchPos[1] - 0.04 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_fox_tail', type: 'capsule', parentNode: tailPivot,
        center: [0, 0.14 * S, -L.tailLen * 0.52], rot: [0.58, 0, 0],
        radius: 0.105 * S, height: L.tailLen * 0.85, axis: 'z', layer: 'character'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}