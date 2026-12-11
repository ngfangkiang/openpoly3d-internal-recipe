// Asset: catfolk_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Anthropomorphic Feline Monarch with Articulated Ears, Skinned Tail, Royal Regalia & Pauldrons

export const meta = {
    id: 'catfolk_king',
    name: 'Catfolk King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'catfolk', 'king', 'royal', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_tabby', options: ['royal_tabby', 'obsidian_panther', 'snow_lynx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'grand_crown', options: ['grand_crown', 'battle_diadem', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tabby', values: { colorway: 'royal_tabby', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'grand_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Prince', values: { colorway: 'royal_tabby', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'battle_diadem', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Lion', values: { colorway: 'royal_tabby', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'grand_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Panther', values: { colorway: 'obsidian_panther', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'battle_diadem', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snow Lynx Exile', values: { colorway: 'snow_lynx', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['catfolk_royal_scepter', 'feline_sun_shield', 'lion_crest_throne', 'catfolk_palace_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_tabby', 'obsidian_panther', 'snow_lynx'], 'royal_tabby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['grand_crown', 'battle_diadem', 'none'], 'grand_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_tabby: {
            fur: '#D99B52', muzzle: '#F5E6CC', earInner: '#E8A89A', nose: '#5C3028',
            mane: '#6E3B1E', cloth: '#A62639', ermine: '#F4EFE6', leather: '#4E3222',
            gold: '#D8A644', gem: '#E63950', iris: '#F2A922'
        },
        obsidian_panther: {
            fur: '#3A3F4B', muzzle: '#7B8494', earInner: '#68596A', nose: '#262A34',
            mane: '#242834', cloth: '#23335C', ermine: '#E8EEF5', leather: '#262A34',
            gold: '#B8C4D0', gem: '#00E5FF', iris: '#00E5FF'
        },
        snow_lynx: {
            fur: '#E4DDD2', muzzle: '#FAF6F0', earInner: '#E2B4B8', nose: '#7A4A4E',
            mane: '#968A7C', cloth: '#265D7A', ermine: '#FFFFFF', leather: '#5E402C',
            gold: '#D4A24C', gem: '#FF3B6B', iris: '#52C4E8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'paladin_knight' });
    const pal = PALETTES[colorway] || PALETTES.royal_tabby;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tailLen: 0.56 * S,
        hasCape: pauldronsTier >= 2
    });

    const matFur = makeMat('mat_cat_fur', 'organic_skin', { color: pal.fur, roughness: 0.54, metalness: 0.02, microKind: 'cloth' });
    const matMuzzle = makeMat('mat_cat_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.50, metalness: 0.02 });
    const matEarInner = makeMat('mat_cat_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.56, metalness: 0.02 });
    const matNose = makeMat('mat_cat_nose', 'primary_surface', { color: pal.nose, roughness: 0.32, metalness: 0.04 });
    const matMane = makeMat('mat_cat_mane', 'primary_surface', { color: pal.mane, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matCloth = makeMat('mat_royal_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matErmine = makeMat('mat_ermine_trim', 'secondary_trim', { color: pal.ermine, roughness: 0.90, metalness: 0.0, microKind: 'cloth' });
    const matLeather = makeMat('mat_royal_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matGold = makeMat('mat_royal_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_royal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_royal_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.11, w * 0.16, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[-0.17, -0.05], [-0.06, -0.13], [0.06, -0.13], [0.17, -0.05]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.ellipse(cx + tx * w, cy + ty * h, w * 0.055, h * 0.072, tx * 0.6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.16, cy - h * 0.22);
        ctx.lineTo(cx - w * 0.12, cy - h * 0.33);
        ctx.lineTo(cx - w * 0.04, cy - h * 0.25);
        ctx.lineTo(cx, cy - h * 0.36);
        ctx.lineTo(cx + w * 0.04, cy - h * 0.25);
        ctx.lineTo(cx + w * 0.12, cy - h * 0.33);
        ctx.lineTo(cx + w * 0.16, cy - h * 0.22);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_tabby;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_muzzle) matByName.mat_cat_muzzle.color.set(p.muzzle);
        if (matByName.mat_cat_ear_inner) matByName.mat_cat_ear_inner.color.set(p.earInner);
        if (matByName.mat_cat_nose) matByName.mat_cat_nose.color.set(p.nose);
        if (matByName.mat_cat_mane) matByName.mat_cat_mane.color.set(p.mane);
        if (matByName.mat_royal_cloth) matByName.mat_royal_cloth.color.set(p.cloth);
        if (matByName.mat_ermine_trim) matByName.mat_ermine_trim.color.set(p.ermine);
        if (matByName.mat_royal_leather) matByName.mat_royal_leather.color.set(p.leather);
        if (matByName.mat_royal_gold) matByName.mat_royal_gold.color.set(p.gold);
        if (matByName.mat_royal_gem) {
            matByName.mat_royal_gem.color.set(g);
            setDayEmissive(matByName.mat_royal_gem, g, 0.22);
            setNightEmissive(matByName.mat_royal_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Torso, Pelvis & Layered Royal Regalia ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.93, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('royal_cuirass', cuirassGeo, matGold));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('royal_chest_crest', cuirassMesh, crestDecalMat, [0.105 * S, 0.105 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.012 * S], parent: trunk.upperTorsoHost
    });

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.003 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.88), 0.14);
    const backCrest = makeMesh('royal_back_crest', backCrestGeo, matGold);
    backCrest.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backGem = makeMesh('royal_back_gem', makeSmoothBlob(0.022 * S, { scaleX: 1.0, scaleY: 1.25, scaleZ: 0.55 }), matGem, false);
    backGem.position.set(0, 0.01 * S, -0.012 * S);
    backCrest.add(backGem);

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.01 * S, 2, 2.5), 0.14);
    const buckle = makeMesh('royal_belt_buckle', buckleGeo, matGold);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGem = makeMesh('royal_buckle_gem', makeSmoothBlob(0.016 * S, { scaleX: 1.1, scaleY: 1.1, scaleZ: 0.55 }), matGem, false);
    buckleGem.position.set(0, 0, 0.012 * S);
    buckle.add(buckleGem);

    // Hero Asymmetry: Diagonal royal baldric sash + right-hip royal seal pouch
    const baldricGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_baldric_sash', baldricGeo, matErmine)));
    baldricGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.55, 0.014 * S);
    const broochGeo = makeLatheProfile([[0, -0.008 * S], [0.028 * S, -0.006 * S], [0.030 * S, 0.004 * S], [0.018 * S, 0.012 * S], [0, 0.014 * S]], 14);
    const brooch = makeMesh('royal_sash_brooch', broochGeo, matGold);
    brooch.rotation.x = Math.PI * 0.5;
    brooch.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(brooch);
    broochGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, -Math.PI * 0.46, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.078 * S, 0.068 * S, 0.014 * S, 2, 2.3, 0.92);
    const pouchMesh = markNamedPart(makeMesh('royal_seal_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('royal_pouch_clasp', makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.5), matGold, false);
    pouchClasp.position.set(-0.026 * S, 0.006 * S, 0);
    pouchMesh.add(pouchClasp);

    // Sculpted Neck Column & Royal Ermine Collar Ruff
    const rNeckTop = 0.058 * S;
    const rNeckBot = 0.066 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeckTop, rNeckBot, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [0.095 * S, -0.022 * S], [0.118 * S, -0.006 * S],
        [0.112 * S, 0.018 * S], [0.082 * S, 0.028 * S], [0, 0.024 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('royal_ermine_collar', collarGeo, matErmine));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // ---- Feline Head, Face, Whiskers, Articulated Ears, Mane & Crown ----
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 16, -24, 0.008 * S);
        const muzzlePad = makeMesh(`muzzle_pad_${tag}`, makeSmoothBlob(0.036 * S, { scaleX: 1.15, scaleY: 0.88, scaleZ: 0.82 }), matMuzzle, false);
        muzzlePad.position.set(cheekPt[0], headCenterY + cheekPt[1], cheekPt[2]);
        trunk.headPivot.add(muzzlePad);

        const tuftPt = evalVinylHeadPoint(L.headH, sgn * 72, -16, -0.008 * S);
        const cheekTuftGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.036 * S, -0.008 * S, 0.006 * S],
            [sgn * 0.062 * S, -0.022 * S, -0.004 * S]
        ], [0.022 * S, 0.016 * S, 0.003 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const cheekTuft = makeMesh(`cheek_tuft_${tag}`, cheekTuftGeo, matMuzzle, false);
        cheekTuft.position.set(tuftPt[0], headCenterY + tuftPt[1], tuftPt[2]);
        trunk.headPivot.add(cheekTuft);
        cheekTuftGeo.dispose();

        for (const [wi, wElev] of [-22, -28].entries()) {
            const wRoot = evalVinylHeadPoint(L.headH, sgn * 28, wElev, -0.004 * S);
            const wGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.055 * S, (wi === 0 ? 0.008 : -0.006) * S, 0.012 * S],
                [sgn * 0.098 * S, (wi === 0 ? 0.004 : -0.016) * S, 0.004 * S]
            ], [0.0036 * S, 0.0024 * S, 0.001 * S], 6, 6);
            const whisker = makeMesh(`whisker_${tag}_${wi + 1}`, wGeo, matErmine, false);
            whisker.position.set(wRoot[0], headCenterY + wRoot[1], wRoot[2]);
            trunk.headPivot.add(whisker);
            wGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matNose, lip: matNose }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matMane, {
        hasAhoge: false, crownExpand: 1.06, sideExpand: 1.07, backExpand: 1.09
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    // Articulated Feline Ears (Autonomous Beastkin Extension)
    const earShape = [
        [-0.048 * S, 0], [-0.040 * S, 0.068 * S], [-0.012 * S, 0.128 * S],
        [0, 0.145 * S], [0.012 * S, 0.128 * S], [0.040 * S, 0.068 * S], [0.048 * S, 0]
    ];
    const earInnerShape = [
        [-0.028 * S, 0.014 * S], [-0.022 * S, 0.066 * S], [0, 0.110 * S], [0.022 * S, 0.066 * S], [0.028 * S, 0.014 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPt = evalVinylHeadPoint(L.headH, sgn * 56, 52, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earPt[0], headCenterY + earPt[1], earPt[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-22, 22] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${tag}_offset`, { rot: [0.10, sgn * 0.24, -sgn * 0.34] });
        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.024 * S, 0.008 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.10);
        earOffset.add(markNamedPart(makeMesh(`cat_ear_${tag}`, earGeo, matFur)));
        earGeo.dispose();

        const innerGeo = makeBeveledExtrude(earInnerShape, 0.012 * S, 0.004 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 });
        const innerMesh = makeMesh(`cat_ear_inner_${tag}`, innerGeo, matEarInner, false);
        innerMesh.position.set(0, 0, 0.012 * S);
        earOffset.add(innerMesh);
        innerGeo.dispose();

        const tipTuftGeo = makeTaperedTube([[0, 0.132 * S, 0], [sgn * 0.008 * S, 0.168 * S, -0.004 * S]], [0.011 * S, 0.002 * S], 6, 6);
        earOffset.add(makeMesh(`cat_ear_tuft_${tag}`, tipTuftGeo, matMane, false));
        tipTuftGeo.dispose();

        if (sideIsLeft(tag)) {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
            const earCuff = makeMesh('royal_ear_cuff_l', cuffGeo, matGold, false);
            earCuff.position.set(0.036 * S, 0.056 * S, 0.002 * S);
            earCuff.rotation.y = Math.PI * 0.45;
            earOffset.add(earCuff);
            cuffGeo.dispose();
        }
    }

    function sideIsLeft(t) { return t === 'l'; }

    // Royal Headgear (Crown / Battle Diadem / None)
    if (headgearStyle !== 'none') {
        const crownGroup = makeGroup('royal_headgear_group');
        crownGroup.position.set(0, headCenterY + L.headH * 0.44, 0.01 * S);
        crownGroup.rotation.set(-0.06, 0, -0.065);
        trunk.headPivot.add(crownGroup);

        if (headgearStyle === 'grand_crown') {
            const bandGeo = makeLatheProfile([
                [0, -0.018 * S], [0.098 * S, -0.018 * S], [0.106 * S, 0.018 * S],
                [0.118 * S, 0.048 * S], [0.098 * S, 0.052 * S], [0.088 * S, 0.014 * S], [0, 0.010 * S]
            ], 24);
            crownGroup.add(markNamedPart(makeMesh('royal_crown_band', bandGeo, matGold)));
            bandGeo.dispose();

            const velvetGeo = makeLatheProfile([
                [0, 0.012 * S], [0.092 * S, 0.012 * S], [0.096 * S, 0.055 * S],
                [0.072 * S, 0.094 * S], [0.030 * S, 0.112 * S], [0, 0.116 * S]
            ], 20);
            crownGroup.add(makeMesh('royal_crown_velvet', velvetGeo, matCloth));
            velvetGeo.dispose();

            const tinePts = [[-0.018 * S, 0], [-0.014 * S, 0.044 * S], [0, 0.072 * S], [0.014 * S, 0.044 * S], [0.018 * S, 0]];
            const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tinePts, 0.014 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
            for (let i = 0; i < 5; i++) {
                const ang = (i / 5) * Math.PI * 2;
                const tine = makeMesh(`crown_tine_${i + 1}`, tineGeo, matGold);
                tine.position.set(Math.sin(ang) * 0.102 * S, 0.040 * S, Math.cos(ang) * 0.102 * S);
                tine.rotation.y = ang;
                crownGroup.add(tine);
            }
            tineGeo.dispose();

            const finialOrb = makeMesh('crown_finial_orb', makeSmoothBlob(0.022 * S, { scaleX: 1, scaleY: 1, scaleZ: 1 }), matGold);
            finialOrb.position.set(0, 0.128 * S, 0);
            crownGroup.add(finialOrb);

            for (const ang of [0, 1.15, -1.15]) {
                const cGem = makeMesh(`crown_gem_${ang === 0 ? 'front' : ang > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.016 * S, { scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65 }), matGem, false);
                cGem.position.set(Math.sin(ang) * 0.108 * S, 0.018 * S, Math.cos(ang) * 0.108 * S);
                cGem.rotation.y = ang;
                crownGroup.add(cGem);
            }
        } else {
            const circletGeo = makeLatheProfile([
                [0, -0.012 * S], [0.118 * S, -0.012 * S], [0.126 * S, 0.008 * S],
                [0.120 * S, 0.024 * S], [0.106 * S, 0.022 * S], [0, 0.006 * S]
            ], 24);
            crownGroup.add(markNamedPart(makeMesh('royal_diadem_band', circletGeo, matGold)));
            circletGeo.dispose();

            const crestPts = [[-0.038 * S, 0], [-0.024 * S, 0.052 * S], [0, 0.078 * S], [0.024 * S, 0.052 * S], [0.038 * S, 0]];
            const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
            const crestMesh = makeMesh('royal_diadem_crest', crestGeo, matGold);
            crestMesh.position.set(0, 0.010 * S, 0.118 * S);
            crownGroup.add(crestMesh);
            crestGeo.dispose();

            const diademGem = makeMesh('royal_diadem_gem', makeSmoothBlob(0.019 * S, { scaleX: 0.9, scaleY: 1.35, scaleZ: 0.6 }), matGem, false);
            diademGem.position.set(0, 0.038 * S, 0.129 * S);
            crownGroup.add(diademGem);
        }
    }

    // ---- Skinned Royal Cape (Built AFTER Outer Garment & Collar Shells) ----
    if (L.hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S, claspMat: matGold
        });
    }

    // ---- Skinned Arms, Bracers, Mitten Paws & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, yStartFrac: 0.20, yEndFrac: 0.88 });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`royal_bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.012 * S, yStartFrac: 0.04, yEndFrac: 0.24 });
        arm.lowerAttachFrame.add(makeMesh(`ermine_cuff_${side}`, cuffTrimGeo, matErmine));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.4);
            const epMesh = makeMesh(`epaulette_${side}`, epGeo, matGold);
            epMesh.position.set(sgn * 0.012 * S, 0.018 * S, 0);
            arm.upperAttachFrame.add(epMesh);
            epGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] } }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`royal_pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGem = makeMesh(`pauldron_gem_${side}`, makeSmoothBlob(0.015 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.6 }), matGem, false);
            pGem.position.set(sgn * (pW * 0.44), 0.034 * S, 0.024 * S);
            pPivot.add(pGem);

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.095 * S), { oval: 0.76 }), 0.12);
                const lameMesh = makeMesh(`royal_pauldron_lame_${side}`, lameGeo, matCloth);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                lameMesh.position.set(sgn * (pW * 0.54), -0.022 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();
            }
        }
    }

    // ---- Skinned Legs, Knee Rondels & Royal Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, 0.024 * S, 0.012 * S, 2, 2.5), 0.14);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matGold);
        kneeGuard.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matMane, hardware: matGold }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // ---- Skinned Feline Tail (Bone->Bone under hipsPivot) ----
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.038 * S, -(L.torsoD * 0.45)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-25, 35], y: [-42, 42] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.04 * S, -0.14 * S],
        [0.02 * S, -0.06 * S, -0.29 * S],
        [0.04 * S, 0.02 * S, -0.43 * S],
        [0.03 * S, 0.14 * S, -0.49 * S]
    ];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, [0.034 * S, 0.030 * S, 0.028 * S, 0.026 * S, 0.020 * S], matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_segment', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 25], y: [-30, 30] }
        });
    }
    const tailRingGeo = new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, 16);
    const tailRing = makeMesh('tail_royal_ring', tailRingGeo, matGold, false);
    tailRing.position.set(0, -0.022 * S, -0.085 * S);
    tailRig.bones[0].add(tailRing);
    tailRingGeo.dispose();

    const tailTuft = makeMesh('tail_tip_tuft', makeSmoothBlob(0.036 * S, { scaleX: 0.9, scaleY: 1.3, scaleZ: 0.95 }), matMane);
    tailTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTuft);

    // ---- Standard & Role-Driven Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });

    // ---- Analytical Colliders ----
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, headCenterY, 0], radius: L.headRx * 1.05, layer: 'character'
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