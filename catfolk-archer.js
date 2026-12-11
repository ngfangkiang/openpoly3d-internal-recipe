// Asset: catfolk_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (Vinyl Chibi + Articulated Cat Ears & Skinned Tail)
export const meta = {
    id: 'catfolk_archer',
    name: 'Catfolk Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'archer', 'ranger', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_lynx', options: ['forest_lynx', 'desert_caracal', 'moon_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['ranger_hood', 'scout_bandana', 'bare_tufts'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Lynx', values: { colorway: 'forest_lynx', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'forest_lynx', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_tufts', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Caracal Warden', values: { colorway: 'desert_caracal', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moon Panther', values: { colorway: 'moon_panther', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'scout_bandana', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunstride Nomad', values: { colorway: 'desert_caracal', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'scout_bandana', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['catfolk_recurve_bow', 'fletched_ranger_quiver', 'sylvan_hunting_dagger', 'forest_watch_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_lynx', 'desert_caracal', 'moon_panther'], 'forest_lynx');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ranger_hood', 'scout_bandana', 'bare_tufts'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        forest_lynx: {
            fur: '#D98E54', cream: '#F7E7CE', innerEar: '#E89B96', nose: '#A85852',
            hair: '#6E3F24', tunic: '#3B8C5A', under: '#2F363D', leather: '#5A3A22',
            metal: '#D4A24C', fletch: '#C93B4B', gem: '#4EE07A'
        },
        desert_caracal: {
            fur: '#D6A46C', cream: '#F6EBD8', innerEar: '#D48A7E', nose: '#8E4D42',
            hair: '#4A3122', tunic: '#B85D3B', under: '#3C322A', leather: '#4D3220',
            metal: '#E2B44F', fletch: '#2F6FD6', gem: '#FF9E2C'
        },
        moon_panther: {
            fur: '#464E5E', cream: '#C9D2E0', innerEar: '#8A7088', nose: '#303440',
            hair: '#242936', tunic: '#2E3D58', under: '#1E232E', leather: '#332A2E',
            metal: '#B8C4D0', fletch: '#7C4DFF', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.forest_lynx;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rNeck: 0.056 * S,
        rEye: 0.068 * 0.42 * S,
        rQuiver: 0.054 * S,
        quiverLen: 0.42 * S
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02, aoBottom: 0.76 });
    const matCream = makeMat('mat_cat_cream', 'organic_skin', { color: pal.cream, roughness: 0.46, metalness: 0.02, aoBottom: 0.80 });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', { color: pal.innerEar, roughness: 0.44, metalness: 0.02 });
    const matNose = makeMat('mat_cat_nose', 'organic_skin', { color: pal.nose, roughness: 0.36, metalness: 0.02 });
    const matBlush = makeMat('mat_cat_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matHair = makeMat('mat_cat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matTunic = makeMat('mat_cat_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_cat_under', 'cloth_accent', { color: pal.under, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_cat_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matFletch = makeMat('mat_cat_fletch', 'cloth_accent', { color: pal.fletch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_cat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_cat_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_cat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy + r * 0.14, r * 0.24, r * 0.20, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[-0.28, -0.14], [-0.10, -0.28], [0.10, -0.28], [0.28, -0.14]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.arc(cx + tx * r, cy + ty * r, r * 0.11, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_lynx;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_cream) matByName.mat_cat_cream.color.set(p.cream);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_cat_tunic) matByName.mat_cat_tunic.color.set(p.tunic);
        if (matByName.mat_cat_under) matByName.mat_cat_under.color.set(p.under);
        if (matByName.mat_cat_leather) matByName.mat_cat_leather.color.set(p.leather);
        if (matByName.mat_cat_metal) matByName.mat_cat_metal.color.set(p.metal);
        if (matByName.mat_cat_fletch) matByName.mat_cat_fletch.color.set(p.fletch);
        if (matByName.mat_cat_gem) {
            matByName.mat_cat_gem.color.set(g);
            setDayEmissive(matByName.mat_cat_gem, g, 0.25);
            setNightEmissive(matByName.mat_cat_gem, g, 1.40);
        }
        if (matByName.mat_cat_crest_decal) {
            setNightEmissive(matByName.mat_cat_crest_decal, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cat_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cat_archer_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestGuard = markNamedPart(makeMesh('cat_chest_guard', chestGuardGeo, matLeather));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cat_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [0.11 * S * buildWidth, L.torsoH * 0.91, 0],
        [-0.145 * S * buildWidth, 0.095 * S, 0],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('archer_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.36, 0.018 * S);
    const claspGeo = makeLatheProfile([[0, -0.008 * S], [0.026 * S, -0.008 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const chestClasp = makeMesh('bandolier_clasp_disk', claspGeo, matMetal);
    chestClasp.rotation.x = Math.PI * 0.5;
    chestClasp.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
    trunk.upperTorsoHost.add(chestClasp);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.28, 0.026 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_ammo_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchLatchGeo = makeRoundedBox(0.020 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const pouchLatch = makeMesh('hip_pouch_latch', pouchLatchGeo, matMetal, false);
    pouchLatch.position.set(pouchPos[0] - 0.026 * S, pouchPos[1] + 0.004 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchLatch);
    pouchLatchGeo.dispose();

    const hipTabPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.35, 0.016 * S);
    const hipTabGeo = makeCurvedPatch(0.095 * S, 0.125 * S, 0.014 * S, 2.2 / (0.095 * S), 0.5 / (0.125 * S), { oval: 0.4 });
    const hipTab = makeMesh('hip_archer_guard_l', hipTabGeo, matTunic);
    hipTab.rotation.y = Math.PI * 0.5;
    hipTab.position.set(hipTabPos[0], hipTabPos[1] - 0.03 * S, hipTabPos[2]);
    trunk.torsoPivot.add(hipTab);
    hipTabGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.10, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.15, 0], [L.rNeck * 1.48, 0.012 * S],
        [L.rNeck * 1.38, 0.040 * S], [L.rNeck * 1.06, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const collarMesh = makeMesh('tunic_neck_collar', collarGeo, matLeather);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('cat_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const muzzlePadGeo = makeRoundedBox(0.115 * S, 0.062 * S, 0.056 * S, 0.024 * S, 2, 2.4);
    const muzzlePad = makeMesh('cat_muzzle_patch', muzzlePadGeo, matCream, false);
    const muzzlePt = evalVinylHeadPoint(L.headH, 0, -18, -0.014 * S);
    muzzlePad.position.set(muzzlePt[0], muzzlePt[1] + L.headH * 0.46, muzzlePt[2]);
    trunk.headPivot.add(muzzlePad);
    muzzlePadGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.008 * S, 2, 2.2);
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();

        for (let wIdx = 0; wIdx < 2; wIdx++) {
            const wBase = evalVinylHeadPoint(L.headH, sgn * 32, -13 - wIdx * 6, -0.005 * S);
            const wMid = evalVinylHeadPoint(L.headH, sgn * 48, -12 - wIdx * 7, 0.022 * S);
            const wTip = evalVinylHeadPoint(L.headH, sgn * 60, -11 - wIdx * 8, 0.048 * S);
            const wGeo = makeTaperedTube([
                [wBase[0], wBase[1] + L.headH * 0.46, wBase[2]],
                [wMid[0], wMid[1] + L.headH * 0.46, wMid[2]],
                [wTip[0], wTip[1] + L.headH * 0.46, wTip[2]]
            ], [0.0055 * S, 0.0038 * S, 0.0012 * S], 6, 6);
            trunk.headPivot.add(makeMesh(`cat_whisker_${tag}_${wIdx + 1}`, wGeo, matHair, false));
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matFur, nose: matNose, lip: matNose },
        { headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega' }
    );

    const hairStyle = headgearStyle === 'ranger_hood' ? 'short_crop' : 'spiky_hero';
    const hair = buildStylizedHairstyle(L.headH, hairStyle, matHair, {
        hasAhoge: headgearStyle !== 'ranger_hood',
        underHelmet: headgearStyle === 'ranger_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 46, 56, -0.016 * S);
        const earPivot = makeBonePivot(
            `ear_${side}_pivot`, trunk.headPivot,
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            { role: 'ear_emote', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-20, 20] } }
        );
        const earPts = [
            [0, -0.012 * S, 0],
            [sgn * 0.032 * S, 0.068 * S, 0.008 * S],
            [sgn * 0.052 * S, 0.148 * S, 0.014 * S],
            [sgn * 0.058 * S, 0.175 * S, 0.010 * S]
        ];
        const outerEarGeo = makeTaperedTube(earPts, [0.044 * S, 0.038 * S, 0.016 * S, 0.005 * S], 10, 10, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`cat_ear_outer_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarPts = [
            [sgn * 0.006 * S, 0.010 * S, 0.016 * S],
            [sgn * 0.028 * S, 0.068 * S, 0.022 * S],
            [sgn * 0.046 * S, 0.132 * S, 0.022 * S]
        ];
        const innerEarGeo = makeTaperedTube(innerEarPts, [0.024 * S, 0.020 * S, 0.007 * S], 8, 8, {
            profile: 'd_trim', aspect: 0.48, normalHint: [0, 0, 1]
        });
        earPivot.add(makeMesh(`cat_ear_inner_${side}`, innerEarGeo, matInnerEar, false));
        innerEarGeo.dispose();

        const tuftPts = [
            [sgn * 0.054 * S, 0.155 * S, 0.012 * S],
            [sgn * 0.062 * S, 0.192 * S, 0.006 * S],
            [sgn * 0.066 * S, 0.215 * S, -0.002 * S]
        ];
        const tuftGeo = makeTaperedTube(tuftPts, [0.010 * S, 0.007 * S, 0.0018 * S], 6, 6, { profile: 'blade_lock', widthHint: [0, 0, 1] });
        earPivot.add(makeMesh(`cat_ear_tuft_${side}`, tuftGeo, matHair, false));
        tuftGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
            const earCuff = makeMesh('ear_gold_cuff_l', cuffGeo, matMetal, false);
            earCuff.position.set(sgn * 0.040 * S, 0.095 * S, 0.012 * S);
            earCuff.rotation.set(0.3, 0.5, 0.2);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed',
            expand: 1.08, crownExpand: 1.10, sideExpand: 1.07, backExpand: 1.12,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 38, faceBotElevDeg: -38,
            browPeak: 0.030 * S, browOverhang: 0.028 * S, tailLength: 0.18 * S, tailDroop: 0.06 * S,
            shoulderFlare: 0.032 * S
        });
        const hoodMesh = markNamedPart(makeMesh('ranger_pointed_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodBroochPt = evalVinylHeadPoint(L.headH, 0, 42, 0.036 * S);
        const hoodBroochGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const hoodBrooch = makeMesh('hood_brow_emblem', hoodBroochGeo, matMetal, false);
        hoodBrooch.position.set(hoodBroochPt[0], hoodBroochPt[1] + L.headH * 0.46, hoodBroochPt[2]);
        hoodBrooch.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    } else if (headgearStyle === 'scout_bandana') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const pt = evalVinylHeadPoint(L.headH, az, 30, 0.014 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('scout_bandana_wrap', bandGeo, matTunic)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, -152, 26, 0.024 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.034 * S, 0.012 * S, 2, 2.3);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matTunic);
        knotMesh.position.set(knotPt[0], knotPt[1] + L.headH * 0.46, knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (let t = 0; t < 2; t++) {
            const sx = -0.025 * S * (t === 0 ? 1 : 2.1);
            const tGeo = makeTaperedTube([
                [knotPt[0], knotPt[1] + L.headH * 0.46, knotPt[2]],
                [knotPt[0] + sx, knotPt[1] + L.headH * 0.46 - 0.075 * S, knotPt[2] - 0.042 * S],
                [knotPt[0] + sx * 1.4, knotPt[1] + L.headH * 0.46 - 0.155 * S, knotPt[2] - 0.075 * S]
            ], [0.016 * S, 0.022 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] });
            trunk.headPivot.add(makeMesh(`bandana_tail_${t + 1}`, tGeo, matFletch, false));
            tGeo.dispose();
        }
    } else {
        const circPt = evalVinylHeadPoint(L.headH, 0, 34, 0.016 * S);
        const circGeo = makeRoundedBox(0.046 * S, 0.030 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const circMesh = makeMesh('forehead_scout_clasp', circGeo, matMetal, false);
        circMesh.position.set(circPt[0], circPt[1] + L.headH * 0.46, circPt[2]);
        trunk.headPivot.add(circMesh);
        circGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: side === 'l' ? 0.18 : 0.36,
            yEndFrac: 0.90,
            clearance: 0.014 * S,
            flareTop: side === 'l' ? 0.012 * S : 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`archer_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardPlateGeo = makeCurvedPatch(0.068 * S, 0.115 * S, 0.012 * S, 2.4 / (0.068 * S), 0.4 / (0.115 * S), { oval: 0.45 });
            const guardPlate = makeMesh('bow_arm_guard_plate', guardPlateGeo, matMetal);
            guardPlate.position.set(0.044 * S, -L.lowerArmLen * 0.52, 0.018 * S);
            guardPlate.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(guardPlate);
            guardPlateGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`, trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0],
                {
                    role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const asymBoost = side === 'l' ? 1.14 : 0.94;
            const pW = 0.118 * S * (0.85 + pauldronsTier * 0.10) * asymBoost;
            const pH = 0.128 * S * asymBoost;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matMetal : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, pH * 0.72, 0.014 * S, 2.8 / Math.max(0.05, pW * 0.78), 1.3 / Math.max(0.05, pH * 0.72), { oval: 0.65 }), 0.10);
                const trimMesh = makeMesh(`pauldron_tier_${side}`, trimGeo, matMetal);
                trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                trimMesh.position.set(sgn * (pW * 0.46), -0.024 * S, 0);
                pPivot.add(trimMesh);
                trimGeo.dispose();

                if (side === 'l') {
                    const pGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
                    const pGem = makeMesh('pauldron_rune_gem_l', pGemGeo, matGem, false);
                    pGem.position.set(sgn * (pW * 0.36), 0.042 * S, 0.024 * S);
                    pPivot.add(pGem);
                    pGemGeo.dispose();
                }
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, kneeCuffGeo, matTunic));
        kneeCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot(
        'tail_pivot', trunk.hipsPivot,
        [0, 0.032 * S, -(pelvisD * 0.44)],
        { role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] } }
    );
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.025 * S, -0.11 * S],
        [0.035 * S, 0.015 * S, -0.25 * S],
        [0.058 * S, 0.145 * S, -0.35 * S],
        [0.042 * S, 0.285 * S, -0.38 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.038 * S, 0.034 * S, 0.032 * S, 0.034 * S, 0.024 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 16, radialSeg: 10
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 32], y: [-38, 38], z: [-22, 22] } });
    }
    const tailTipGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.056 * S, 0.026 * S, 2, 2.3);
    const tailTip = makeMesh('cat_tail_tip_tuft', tailTipGeo, matCream, false);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const quiverGroup = new THREE.Group();
    quiverGroup.name = 'back_quiver_assembly';
    quiverGroup.position.set(-0.045 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.058 * S));
    quiverGroup.rotation.set(0.08, 0, 0.36);
    trunk.upperTorsoHost.add(quiverGroup);

    const qHalf = L.quiverLen * 0.5;
    const quiverGeo = makeLatheProfile([
        [0, -qHalf], [L.rQuiver * 0.72, -qHalf], [L.rQuiver * 0.84, -qHalf + 0.04 * S],
        [L.rQuiver, qHalf - 0.03 * S], [L.rQuiver * 1.12, qHalf], [0, qHalf]
    ], 14);
    const quiverBody = markNamedPart(makeMesh('archer_back_quiver', quiverGeo, matLeather));
    quiverGroup.add(quiverBody);
    quiverGeo.dispose();

    for (const bandY of [-qHalf * 0.55, qHalf * 0.78]) {
        const bandGeo = new THREE.TorusGeometry(L.rQuiver * 1.04, 0.008 * S, 8, 16);
        const band = makeMesh(bandY > 0 ? 'quiver_rim_top' : 'quiver_rim_bot', bandGeo, matMetal);
        band.rotation.x = Math.PI * 0.5;
        band.position.y = bandY;
        quiverGroup.add(band);
        bandGeo.dispose();
    }

    const badgeGeo = makeLatheProfile([[0, -0.007 * S], [0.038 * S, -0.007 * S], [0.038 * S, 0.007 * S], [0, 0.007 * S]], 16);
    const quiverBadge = makeMesh('quiver_crest_badge', badgeGeo, matMetal);
    quiverBadge.rotation.x = Math.PI * 0.5;
    quiverBadge.position.set(0, 0.02 * S, -(L.rQuiver + 0.005 * S));
    quiverGroup.add(quiverBadge);
    badgeGeo.dispose();
    mountSurfaceDecal('quiver_crest_emblem', quiverBadge, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: quiverBadge
    });

    const arrowOffsets = [[-0.018 * S, 0.010 * S], [0.018 * S, 0.012 * S], [0, -0.016 * S]];
    const fletchPts = [[0, 0], [0.022 * S, 0.014 * S], [0.020 * S, 0.064 * S], [0, 0.052 * S]];
    const fletchGeo = makeBeveledExtrude(fletchPts, 0.004 * S, 0.0012 * S, { axis: 'z' });
    for (let i = 0; i < arrowOffsets.length; i++) {
        const [ax, az] = arrowOffsets[i];
        const shaft = makeMesh(`quiver_arrow_shaft_${i + 1}`, new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.22 * S, 6), matWood);
        shaft.position.set(ax, qHalf + 0.055 * S, az);
        quiverGroup.add(shaft);
        for (let f = 0; f < 2; f++) {
            const vane = makeMesh(`quiver_arrow_fletch_${i + 1}_${f + 1}`, fletchGeo, matFletch, false);
            vane.position.set(ax, qHalf + 0.088 * S, az);
            vane.rotation.y = f * Math.PI + i * 0.6;
            quiverGroup.add(vane);
        }
    }
    fletchGeo.dispose();

    if (headgearStyle !== 'ranger_hood') {
        buildHumanoidScarf(torsoSpec, trunk, matTunic, { scale: S, side: 'l', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.52)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.045 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.56)], [0.08, Math.PI, -0.36], {
        accepts: ['ammo_quiver']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.068 * S, -L.upperLegLen * 0.45, 0.015 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}