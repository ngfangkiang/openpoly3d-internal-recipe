// Asset: catfolk_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi catfolk rogue with articulated feline ears, S-curved tail, scarf, bandolier & headgear.
// Supports lite_11 & standard_15 humanoid rig tiers, 6-channel facial morphs & blind-plug sockets.

export const meta = {
    id: 'catfolk_rogue',
    name: 'Catfolk Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'rogue', 'catfolk', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_tabby', options: ['shadow_tabby', 'ginger_bandit', 'snow_lynx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.14, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_hood', options: ['none', 'assassin_hood', 'bandana'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Tabby', values: { colorway: 'shadow_tabby', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Kit', values: { colorway: 'ginger_bandit', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guild Captain', values: { colorway: 'snow_lynx', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'assassin_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Prowler', values: { colorway: 'shadow_tabby', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'assassin_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alley Bandit', values: { colorway: 'ginger_bandit', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'bandana', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['twin_shadow_daggers', 'rogue_lockpick_pouch', 'roof_gargoyle_perch', 'alleyway_gas_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_tabby', 'ginger_bandit', 'snow_lynx'], 'shadow_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['none', 'assassin_hood', 'bandana'], 'assassin_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_tabby: {
            fur: '#5C6370', furLight: '#E8DFD1', innerEar: '#E69B9B',
            tunic: '#323846', scarf: '#A83244', leather: '#5A3A22',
            brass: '#D4A24C', iron: '#3A414A', hair: '#262A34', gem: '#38E07B'
        },
        ginger_bandit: {
            fur: '#C87A42', furLight: '#F6EAD7', innerEar: '#EE9E95',
            tunic: '#2F5E48', scarf: '#C95B2B', leather: '#4E311E',
            brass: '#DFB054', iron: '#3B4049', hair: '#3B2820', gem: '#FFAE2B'
        },
        snow_lynx: {
            fur: '#D6DEE8', furLight: '#F5F8FC', innerEar: '#EBA4A8',
            tunic: '#283B5E', scarf: '#2D8A9C', leather: '#3E4554',
            brass: '#B8C4D0', iron: '#3A414A', hair: '#2D3442', gem: '#00D8FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_tabby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        earH: 0.135 * S,
        earW: 0.082 * S,
        tailLen: 0.44 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02 });
    const matFurLight = makeMat('mat_cat_fur_light', 'organic_skin', { color: pal.furLight, roughness: 0.46, metalness: 0.02 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.45, metalness: 0.0 });
    const matTunic = makeMat('mat_rogue_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_rogue_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rogue_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_rogue_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matIron = makeMat('mat_rogue_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_rogue_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.22, cy + rad * 0.08);
        ctx.lineTo(cx, cy + rad * 0.54);
        ctx.lineTo(cx - rad * 0.22, cy + rad * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.brass;
        for (const ox of [-0.36, 0.36]) {
            ctx.beginPath();
            ctx.arc(cx + rad * ox, cy - rad * 0.16, rad * 0.13, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_tabby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_light) matByName.mat_cat_fur_light.color.set(p.furLight);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_rogue_tunic) matByName.mat_rogue_tunic.color.set(p.tunic);
        if (matByName.mat_rogue_scarf) matByName.mat_rogue_scarf.color.set(p.scarf);
        if (matByName.mat_rogue_leather) matByName.mat_rogue_leather.color.set(p.leather);
        if (matByName.mat_rogue_brass) matByName.mat_rogue_brass.color.set(p.brass);
        if (matByName.mat_rogue_iron) matByName.mat_rogue_iron.color.set(p.iron);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_rogue_gem) {
            matByName.mat_rogue_gem.color.set(g);
            setDayEmissive(matByName.mat_rogue_gem, g, 0.22);
            setNightEmissive(matByName.mat_rogue_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Torso Garment Layering ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const vestMesh = markNamedPart(makeMesh('char_leather_vest', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.052 * S, 0.132 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const corePivot = makeBonePivot('core_pivot', trunk.torsoPivot, [bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const gemCoreGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    const gemCore = makeMesh('belt_gem_core', gemCoreGeo, matGem, false);
    gemCore.rotation.z = Math.PI * 0.25;
    corePivot.add(gemCore);
    gemCoreGeo.dispose();

    // ---- Hero Asymmetry: Diagonal Bandolier, Guild Medallion, Hip Pouch & Back Smoke Bombs ----
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.125 * S * buildWidth, L.torsoH * 0.88, 0.02 * S],
        [-0.145 * S * buildWidth, 0.095 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rMedallion = 0.032 * S;
    const medalPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.26, 0.016 * S);
    const medalGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.06, 0.014 * S, 16);
    const medalMesh = makeMesh('guild_medallion', medalGeo, matBrass);
    medalMesh.rotation.set(Math.PI * 0.5, 0, -0.24);
    medalMesh.position.set(medalPos[0], trunk.toUpperTorsoY(medalPos[1]), medalPos[2]);
    trunk.upperTorsoHost.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('guild_crest_decal', medalMesh, matGuildCrest, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: medalMesh
    });

    for (let i = 0; i < 2; i++) {
        const knPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.48 - i * 0.14), -0.18 - i * 0.22, 0.016 * S);
        const hiltGeo = makeRoundedBox(0.016 * S, 0.068 * S, 0.014 * S, 0.004 * S, 2, 2.3);
        const hiltMesh = makeMesh(`throwing_knife_hilt_${i + 1}`, hiltGeo, matIron);
        hiltMesh.position.set(knPos[0], knPos[1], knPos[2]);
        hiltMesh.rotation.set(0.10, -0.24, 0.62);
        trunk.torsoPivot.add(hiltMesh);
        hiltGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.46, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.076 * S, 0.078 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const claspMesh = makeMesh('hip_pouch_clasp', claspGeo, matBrass);
    claspMesh.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const rBomb = 0.028 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const bPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI + sgn * 0.42, 0.020 * S);
        const bombGeo = makeSmoothBlob(rBomb, { wSeg: 12, hSeg: 10, amp: 0.04, seed: 11 + idx });
        const bombMesh = makeMesh(`smoke_bomb_${sgn > 0 ? 'l' : 'r'}`, bombGeo, matIron);
        bombMesh.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bombMesh);
        bombGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(rBomb * 0.36, rBomb * 0.44, 0.018 * S, 8);
        const capMesh = makeMesh(`smoke_bomb_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        capMesh.position.set(bPos[0], bPos[1] + rBomb * 0.92, bPos[2]);
        trunk.torsoPivot.add(capMesh);
        capGeo.dispose();
    }

    // ---- Neck, Feline Head, Eyes, Blush, Whiskers & Morphs ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarProfile = [
        [0.060 * S, -0.022 * S], [0.078 * S, -0.018 * S],
        [0.082 * S, 0.008 * S], [0.064 * S, 0.020 * S], [0.060 * S, 0.018 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 16);
    const collarTrim = makeMesh('neck_collar_trim', collarGeo, matLeather);
    collarTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.010 * S), 0);
    trunk.upperTorsoHost.add(collarTrim);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const muzzlePatchPos = evalVinylHeadPoint(L.headH, 0, -16, -0.006 * S);
    const muzzleGeo = makeSmoothBlob(0.052 * S, { wSeg: 12, hSeg: 10, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.62, amp: 0.02 });
    const muzzlePatch = makeMesh('cat_muzzle_patch', muzzleGeo, matFurLight);
    muzzlePatch.position.set(muzzlePatchPos[0], headCenterY + muzzlePatchPos[1], muzzlePatchPos[2]);
    trunk.headPivot.add(muzzlePatch);
    muzzleGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35, amp: 0.0 });
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();

        const tuftAnchor = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.012 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.026 * S, -0.008 * S, 0.004 * S], [sgn * 0.044 * S, -0.018 * S, 0.006 * S]],
            [0.018 * S, 0.012 * S, 0.003 * S], 6, 8, { profile: 'blade_lock', widthHint: [0, 0, 1] }
        );
        const tuftMesh = makeMesh(`cheek_tuft_${tag}`, tuftGeo, matFurLight);
        tuftMesh.position.set(tuftAnchor[0], headCenterY + tuftAnchor[1], tuftAnchor[2]);
        trunk.headPivot.add(tuftMesh);
        tuftGeo.dispose();

        for (let wIdx = 0; wIdx < 2; wIdx++) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 36, -15 - wIdx * 7, -0.006 * S);
            const wGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.036 * S, (0.004 - wIdx * 0.010) * S, 0.012 * S], [sgn * 0.068 * S, (0.002 - wIdx * 0.018) * S, 0.008 * S]],
                [0.0034 * S, 0.0024 * S, 0.0012 * S], 5, 6
            );
            const wMesh = makeMesh(`cat_whisker_${tag}_${wIdx + 1}`, wGeo, matFurLight, false);
            wMesh.position.set(wBase[0], headCenterY + wBase[1], wBase[2]);
            trunk.headPivot.add(wMesh);
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matFur, nose: matInnerEar, lip: matLeather },
        { headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega' }
    );

    // ---- Hair & Headgear ----
    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle === 'assassin_hood',
        hasAhoge: headgearStyle === 'none'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'assassin_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.07, faceOpenHalfWDeg: 56,
            browPeak: 0.026 * S, browOverhang: 0.020 * S, tailLength: 0.16 * S, neckDrapeDrop: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_assassin_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'bandana') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.012 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('rogue_bandana_band', bandGeo, matScarf)));
        bandGeo.dispose();

        const knotPos = evalVinylHeadPoint(L.headH, 180, 22, 0.014 * S);
        const knotGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.85, amp: 0.06 });
        const knotMesh = makeMesh('bandana_knot', knotGeo, matScarf);
        knotMesh.position.set(knotPos[0], headCenterY + knotPos[1], knotPos[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.032 * S, -0.045 * S, -0.042 * S], [sgn * 0.056 * S, -0.105 * S, -0.072 * S]],
                [0.016 * S, 0.020 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.32 }
            );
            const tailMesh = makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matScarf);
            tailMesh.position.set(knotPos[0], headCenterY + knotPos[1], knotPos[2]);
            trunk.headPivot.add(tailMesh);
            tailGeo.dispose();
        }
    }

    // ---- Articulated Cat Ears (Zeroed Rest Pose + Left Ear Rings) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 48, 52, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], headCenterY + earBase[1], earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 22], z: side === 'l' ? [-25, 18] : [-18, 25] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.10, sgn * 0.20, -sgn * 0.30] });

        const earOuterGeo = makeTaperedTube(
            [[0, -0.010 * S, 0], [0, L.earH * 0.48, 0.004 * S], [0, L.earH, -0.004 * S]],
            [L.earW * 0.54, L.earW * 0.38, 0.006 * S], 8, 10, { profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1] }
        );
        earOffset.add(markNamedPart(makeMesh(`cat_ear_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerGeo = makeTaperedTube(
            [[0, 0.008 * S, 0.012 * S], [0, L.earH * 0.46, 0.013 * S], [0, L.earH * 0.80, 0.005 * S]],
            [L.earW * 0.34, L.earW * 0.24, 0.004 * S], 6, 8, { profile: 'd_trim', aspect: 0.32, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matInnerEar));
        earInnerGeo.dispose();

        const earTipGeo = makeTaperedTube(
            [[0, L.earH * 0.88, -0.002 * S], [sgn * 0.006 * S, L.earH * 1.12, -0.008 * S]],
            [0.010 * S, 0.002 * S], 4, 6
        );
        earOffset.add(makeMesh(`cat_ear_tuft_${side}`, earTipGeo, matHair));
        earTipGeo.dispose();

        if (side === 'l') {
            for (let rIdx = 0; rIdx < 2; rIdx++) {
                const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
                const ringMesh = makeMesh(`ear_ring_${rIdx + 1}`, ringGeo, matBrass);
                ringMesh.position.set(L.earW * 0.36 - rIdx * 0.006 * S, L.earH * (0.40 + rIdx * 0.16), 0.002 * S);
                ringMesh.rotation.set(0.15, Math.PI * 0.45, 0);
                earOffset.add(ringMesh);
                ringGeo.dispose();
            }
        }
    }

    // ---- Arms, Bracers, Mitten Paws & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        const studGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const studMesh = makeMesh(`bracer_stud_${side}`, studGeo, matBrass);
        studMesh.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const showPauldron = (pauldronsTier >= 3) || (pauldronsTier === 2 && side === 'l');
        if (showPauldron) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matIron : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.012 * S, 8);
            const rivetMesh = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass);
            rivetMesh.position.set(sgn * (pW * 0.38), 0.034 * S, 0.026 * S);
            pPivot.add(rivetMesh);
            rivetGeo.dispose();
        }
    }

    // ---- Agile Legs, Thigh Holster & Stylized Boots ----
    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'r') {
            const strapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56,
                clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matTunic));
            strapGeo.dispose();

            const holsterGeo = makeRoundedBox(0.026 * S, 0.082 * S, 0.038 * S, 0.007 * S, 2, 2.4);
            const holsterMesh = makeMesh('thigh_holster_sheath_r', holsterGeo, matLeather);
            holsterMesh.position.set(-0.072 * S, -L.upperLegLen * 0.45, 0.008 * S);
            leg.upperAttachFrame.add(holsterMesh);
            holsterGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Articulated Skinned Feline Tail (Back Focal Anchor) ----
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.036 * S, -(hipSlice.rz + 0.006 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.024 * S],
        [0, -0.045 * S, -0.12 * S],
        [0.028 * S, 0.015 * S, -0.26 * S],
        [0.056 * S, 0.145 * S, -0.34 * S],
        [0.034 * S, 0.255 * S, -0.31 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.028 * S, 0.025 * S, 0.024 * S, 0.026 * S, 0.020 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-26, 26], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tipTuftGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, amp: 0.05 });
    const tipTuft = makeMesh('tail_tip_tuft', tipTuftGeo, matFurLight);
    tipTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tipTuft);
    tipTuftGeo.dispose();

    // ---- Flowing Rogue Scarf (Called AFTER Outer Tunic & Belt) ----
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matBrass });

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.088 * S, -L.upperLegLen * 0.44, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.022 * S, pouchPos[1] + 0.04 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}