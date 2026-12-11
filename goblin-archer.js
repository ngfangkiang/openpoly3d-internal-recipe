// Asset: goblin_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi goblin archer with articulated pointed ears, diagonal quiver, and 3 headgear silhouettes.

export const meta = {
    id: 'goblin_archer',
    name: 'Goblin Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'archer', 'ranger', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_raider', options: ['moss_raider', 'cave_stalker', 'ember_bandit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['ranger_hood', 'scout_goggles', 'war_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Raider', values: { colorway: 'moss_raider', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cave Sneak', values: { colorway: 'moss_raider', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'scout_goggles', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warband Chief', values: { colorway: 'ember_bandit', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Stalker', values: { colorway: 'cave_stalker', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'scout_goggles', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ember Marksman', values: { colorway: 'ember_bandit', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['goblin_recurve_bow', 'poison_arrow_bundle', 'goblin_watchtower', 'forest_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_raider', 'cave_stalker', 'ember_bandit'], 'moss_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ranger_hood', 'scout_goggles', 'war_mohawk'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_raider: { skin: '#6FA658', skinDark: '#507D40', tunic: '#3B6E4A', leather: '#5A3A22', leatherLight: '#7E5434', metal: '#C89B4B', iron: '#434A54', hair: '#2B2523', feather: '#C93B4B', gem: '#FF9E2C', eye: '#F2B830' },
        cave_stalker: { skin: '#5C8A6E', skinDark: '#3E634E', tunic: '#343D52', leather: '#3B2D2A', leatherLight: '#59443F', metal: '#9AA6B5', iron: '#2E3440', hair: '#222630', feather: '#5280E0', gem: '#00E5FF', eye: '#00E5FF' },
        ember_bandit: { skin: '#7DA04B', skinDark: '#597533', tunic: '#8F352E', leather: '#4D3220', leatherLight: '#784E32', metal: '#D4A24C', iron: '#3A3A40', hair: '#2E2320', feather: '#E6A030', gem: '#FF4E3B', eye: '#FF6B35' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_raider;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.43 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.044 * S,
        rEye: 0.068 * 0.42 * S, rQuiver: 0.056 * S, quiverLen: 0.38 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matSkinDark = makeMat('mat_goblin_skin_dark', 'organic_skin', { color: pal.skinDark, roughness: 0.48, metalness: 0.02 });
    const matTunic = makeMat('mat_goblin_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLeatherLight = makeMat('mat_goblin_leather_light', 'secondary_trim', { color: pal.leatherLight, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_goblin_wood', 'wood_natural', { color: '#8A5B36', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matMetal = makeMat('mat_goblin_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matIron = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_goblin_feather', 'cloth_accent', { color: pal.feather, roughness: 0.80, metalness: 0.02 });
    const matGlass = makeMat('mat_goblin_lens', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const emblemDecalMat = makeCanvasDecal('mat_goblin_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#332318';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = '#E8C472';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, cy + r * 0.62);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.58);
        ctx.stroke();
        ctx.fillStyle = '#E8C472';
        ctx.beginPath();
        ctx.moveTo(cx + r * 0.68, cy - r * 0.68);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_raider;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_skin_dark) matByName.mat_goblin_skin_dark.color.set(p.skinDark);
        if (matByName.mat_goblin_tunic) matByName.mat_goblin_tunic.color.set(p.tunic);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_leather_light) matByName.mat_goblin_leather_light.color.set(p.leatherLight);
        if (matByName.mat_goblin_metal) matByName.mat_goblin_metal.color.set(p.metal);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.iron);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_feather) matByName.mat_goblin_feather.color.set(p.feather);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.22);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const brigGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const brigMesh = markNamedPart(makeMesh('goblin_chest_brigandine', brigGeo, matLeatherLight));
    brigMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(brigMesh);
    brigGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('goblin_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('goblin_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.92, 0.01 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolier = markNamedPart(makeMesh('goblin_bandolier_strap', strapGeo, matLeatherLight));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.18, 0.012 * S);
    const badgeGeo = makeLatheProfile([
        [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.038 * S, 0], [0.034 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    badgeGeo.rotateX(Math.PI * 0.5);
    const chestBadge = makeMesh('goblin_chest_medallion', badgeGeo, matMetal);
    chestBadge.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    chestBadge.rotation.y = 0.18;
    trunk.upperTorsoHost.add(chestBadge);
    badgeGeo.dispose();
    mountSurfaceDecal('goblin_emblem_decal', chestBadge, emblemDecalMat, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.014 * S);
    const pouchGroup = makeGroup('goblin_hip_pouch');
    pouchGroup.position.set(pouchPos[0], pouchPos[1] + 0.04 * S, pouchPos[2]);
    pouchGroup.rotation.set(0, Math.PI * 0.44, 0.06);
    const pouchBodyGeo = makeRoundedBox(0.082 * S, 0.095 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const pouchBody = makeMesh('hip_pouch_body', pouchBodyGeo, matLeatherLight);
    pouchGroup.add(pouchBody);
    pouchBodyGeo.dispose();
    const pouchFlapGeo = makeRoundedBox(0.088 * S, 0.042 * S, 0.058 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matLeather);
    pouchFlap.position.set(0, 0.032 * S, 0.004 * S);
    pouchGroup.add(pouchFlap);
    pouchFlapGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(0, 0.012 * S, 0.030 * S);
    pouchGroup.add(pouchClasp);
    pouchClaspGeo.dispose();
    trunk.hipsPivot.add(pouchGroup);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.088 * S, 0.022 * S], [0.072 * S, 0.048 * S], [0.058 * S, 0.048 * S], [0, 0.040 * S]
    ], 16);
    const collarMesh = makeMesh('goblin_neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: pal.eye, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.2);
        const blush = makeMesh(`cheek_mark_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matSkinDark, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: gemHex
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = makeBonePivot(
            `ear_${side}_pivot`,
            trunk.headPivot,
            [sgn * L.headRx * 0.90, L.headH * 0.44, -0.012 * S],
            { role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['z', 'y'], limitsDeg: { z: [-22, 22], y: [-18, 18] } }
        );
        const earPts = [
            [-sgn * 0.025 * S, -0.006 * S, 0],
            [sgn * 0.055 * S, 0.012 * S, -0.015 * S],
            [sgn * 0.135 * S, 0.038 * S, -0.035 * S],
            [sgn * 0.205 * S, 0.068 * S, -0.055 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.032 * S, 0.028 * S, 0.018 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.55, widthHint: [0, 1, 0], capEnds: true
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const innerEarPts = [
            [sgn * 0.012 * S, 0.002 * S, 0.008 * S],
            [sgn * 0.075 * S, 0.020 * S, -0.004 * S],
            [sgn * 0.145 * S, 0.044 * S, -0.022 * S]
        ];
        const innerEarGeo = makeTaperedTube(innerEarPts, [0.016 * S, 0.013 * S, 0.004 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.7, widthHint: [0, 1, 0], capEnds: true
        });
        earPivot.add(makeMesh(`goblin_ear_inner_${side}`, innerEarGeo, matSkinDark, false));
        innerEarGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('goblin_ear_ring_l', ringGeo, matMetal);
            earRing.position.set(sgn * 0.115 * S, 0.018 * S, -0.025 * S);
            earRing.rotation.set(0.25, 0.45, 0.15);
            earPivot.add(earRing);
            ringGeo.dispose();
        } else {
            const cuffGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 8, 12);
            const earCuff = makeMesh('goblin_ear_cuff_r', cuffGeo, matIron);
            earCuff.position.set(sgn * 0.095 * S, 0.028 * S, -0.020 * S);
            earCuff.rotation.set(0.15, -0.55, 0.25);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'ranger_hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', faceOpenHalfWDeg: 56, tailLength: 0.22 * S, tailDroop: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('goblin_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'scout_goggles') {
        const spikyHair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        spikyHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(spikyHair.group);

        const goggleStrapPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -180 + (360 * i) / 12;
            const pt = evalVinylHeadPoint(L.headH, az, 28, 0.012 * S);
            goggleStrapPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const strapBandGeo = makeTaperedTube(goggleStrapPts, 0.014 * S, 24, 6, {
            profile: 'strap', aspect: 0.45, closed: true, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('scout_goggle_strap', strapBandGeo, matLeather)));
        strapBandGeo.dispose();

        const rLens = 0.042 * S;
        const bezelGeo = makeLatheProfile([
            [0, -0.016 * S], [rLens * 0.92, -0.016 * S], [rLens * 1.12, -0.006 * S],
            [rLens * 1.12, 0.014 * S], [rLens * 0.92, 0.016 * S], [0, 0.016 * S]
        ], 16);
        bezelGeo.rotateX(Math.PI * 0.5);
        const lensGeo = makeLatheProfile([
            [0, 0], [rLens * 0.88, 0], [rLens * 0.85, 0.012 * S], [0, 0.018 * S]
        ], 14);
        lensGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 24, 30, 0.018 * S);
            const bezel = makeMesh(`goggle_bezel_${sgn > 0 ? 'l' : 'r'}`, bezelGeo, matMetal);
            bezel.position.set(gPt[0], gPt[1] + L.headH * 0.46, gPt[2]);
            bezel.rotation.set(-0.32, sgn * 0.34, 0);
            trunk.headPivot.add(bezel);

            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, nightMode ? matGem : matGlass, false);
            lens.position.set(gPt[0], gPt[1] + L.headH * 0.46, gPt[2]);
            lens.rotation.set(-0.32, sgn * 0.34, 0);
            trunk.headPivot.add(lens);
        }
        bezelGeo.dispose();
        lensGeo.dispose();

        const bridgePt = evalVinylHeadPoint(L.headH, 0, 30, 0.024 * S);
        const bridgeGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const bridge = makeMesh('goggle_bridge', bridgeGeo, matLeatherLight);
        bridge.position.set(bridgePt[0], bridgePt[1] + L.headH * 0.46, bridgePt[2]);
        trunk.headPivot.add(bridge);
        bridgeGeo.dispose();
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -180 + (360 * i) / 12;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.010 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 24, 6, {
            profile: 'strap', aspect: 0.48, closed: true, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('war_headband', bandGeo, matTunic)));
        bandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 28, 0.018 * S);
        const crestGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const crest = makeMesh('war_headband_emblem', crestGeo, matMetal);
        crest.position.set(crestPt[0], crestPt[1] + L.headH * 0.46, crestPt[2]);
        crest.rotation.x = -0.26;
        trunk.headPivot.add(crest);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: side === 'l' ? 0.14 : 0.34, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`archery_bracer_${side}`, bracerGeo, side === 'l' ? matLeather : matLeatherLight)));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardGeo = makeRoundedBox(0.022 * S, 0.115 * S, 0.054 * S, 0.007 * S, 2, 2.4);
            const guardPlate = makeMesh('archery_armguard_plate_l', guardGeo, matMetal);
            guardPlate.position.set(0.048 * S, -L.lowerArmLen * 0.50, 0.008 * S);
            arm.lowerAttachFrame.add(guardPlate);
            guardGeo.dispose();
        }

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
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                { role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, side === 'l' || pauldronsTier === 3 ? matIron : matLeatherLight);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.022 * S], [0.002 * S, 0.058 * S], [0, 0.060 * S]], 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matMetal);
                spike.position.set(sgn * (pW * 0.54), 0.052 * S, 0);
                spike.rotation.z = -sgn * 0.45;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const relaxedUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.30, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_wrap_${side}`, kneePadGeo, matLeatherLight));
        kneePadGeo.dispose();

        if (side === 'r') {
            legRRef = leg;
            const sheathGeo = makeRoundedBox(0.028 * S, 0.145 * S, 0.044 * S, 0.008 * S, 2, 2.4);
            const sheath = makeMesh('thigh_dagger_sheath_r', sheathGeo, matLeatherLight);
            sheath.position.set(-0.066 * S, -L.upperLegLen * 0.44, 0.006 * S);
            sheath.rotation.z = 0.08;
            leg.upperAttachFrame.add(sheath);
            sheathGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    const quiverGroup = makeGroup('goblin_back_quiver');
    quiverGroup.position.set(0.015 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), -L.torsoD * 0.50 - L.rQuiver * 0.95);
    quiverGroup.rotation.set(0.08, 0, -0.34);
    trunk.upperTorsoHost.add(quiverGroup);

    const quiverBodyGeo = makeLatheProfile([
        [0, -L.quiverLen * 0.5], [L.rQuiver * 0.68, -L.quiverLen * 0.5], [L.rQuiver * 0.84, -L.quiverLen * 0.35],
        [L.rQuiver * 0.96, L.quiverLen * 0.38], [L.rQuiver * 1.08, L.quiverLen * 0.5], [0, L.quiverLen * 0.5]
    ], 14);
    quiverGroup.add(markNamedPart(makeMesh('quiver_body', quiverBodyGeo, matLeather)));
    quiverBodyGeo.dispose();

    const quiverRimGeo = makeLatheProfile([
        [0, L.quiverLen * 0.40], [L.rQuiver * 1.12, L.quiverLen * 0.40], [L.rQuiver * 1.18, L.quiverLen * 0.48],
        [L.rQuiver * 1.06, L.quiverLen * 0.52], [0, L.quiverLen * 0.52]
    ], 14);
    quiverGroup.add(makeMesh('quiver_rim', quiverRimGeo, matMetal));
    quiverRimGeo.dispose();

    for (const bandY of [-L.quiverLen * 0.14, L.quiverLen * 0.18]) {
        const bandGeo = new THREE.TorusGeometry(L.rQuiver * 0.94, 0.008 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        const qBand = makeMesh(`quiver_band_${bandY > 0 ? 'top' : 'bot'}`, bandGeo, matLeatherLight);
        qBand.position.set(0, bandY, 0);
        quiverGroup.add(qBand);
        bandGeo.dispose();
    }

    const arrowOffsets = [
        [-0.020 * S, 0.012 * S, 0.06],
        [0.018 * S, 0.014 * S, -0.05],
        [0.002 * S, -0.018 * S, 0.02]
    ];
    for (const [idx, [ax, az, tilt]] of arrowOffsets.entries()) {
        const aGroup = makeGroup(`quiver_arrow_${idx + 1}`);
        aGroup.position.set(ax, L.quiverLen * 0.44, az);
        aGroup.rotation.set(tilt, idx * 1.1, -tilt * 0.8);
        const shaftGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.17 * S, 6);
        const shaft = makeMesh(`arrow_shaft_${idx + 1}`, shaftGeo, matWood);
        shaft.position.set(0, 0.065 * S, 0);
        aGroup.add(shaft);
        shaftGeo.dispose();

        const fletchGeo = makeRoundedBox(0.032 * S, 0.064 * S, 0.005 * S, 0.002 * S, 2, 2.0);
        const fletchA = makeMesh(`arrow_fletch_a_${idx + 1}`, fletchGeo, matFeather, false);
        fletchA.position.set(0, 0.115 * S, 0);
        aGroup.add(fletchA);
        const fletchB = makeMesh(`arrow_fletch_b_${idx + 1}`, fletchGeo, matFeather, false);
        fletchB.position.set(0, 0.115 * S, 0);
        fletchB.rotation.y = Math.PI * 0.5;
        aGroup.add(fletchB);
        fletchGeo.dispose();

        const nockGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const nock = makeMesh(`arrow_nock_${idx + 1}`, nockGeo, idx === 0 ? matGem : matMetal, false);
        nock.position.set(0, 0.152 * S, 0);
        aGroup.add(nock);
        nockGeo.dispose();
        quiverGroup.add(aGroup);
    }

    if (pauldronsTier >= 2) {
        buildHumanoidScarf(torsoSpec, trunk, matTunic, { scale: S, side: 'r', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.015 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.10 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperAttachFrame, [-0.072 * S, -L.upperLegLen * 0.44, 0.006 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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