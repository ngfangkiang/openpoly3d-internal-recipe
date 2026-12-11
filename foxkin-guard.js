// Asset: foxkin_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi anthropomorphic fox sentinel with articulated ears, skinned bushy tail & layered guard armor.
export const meta = {
    id: 'foxkin_guard',
    name: 'Foxkin Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'foxkin', 'guard', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_warden', options: ['crimson_warden', 'arctic_sentinel', 'jade_shrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_crest', options: ['open_crest', 'half_helm', 'bandana'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Warden', values: { colorway: 'crimson_warden', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'open_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Scout', values: { colorway: 'jade_shrine', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'bandana', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Captain', values: { colorway: 'crimson_warden', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'half_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lunar Watch', values: { colorway: 'arctic_sentinel', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'half_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrine Sentinel', values: { colorway: 'jade_shrine', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'open_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['foxkin_halberd', 'shrine_guard_shield', 'kitsune_lantern_post', 'bamboo_watch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeBonePivot, makeOffsetGroup, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeSkinnedTube,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_warden', 'arctic_sentinel', 'jade_shrine'], 'crimson_warden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_crest', 'half_helm', 'bandana'], 'open_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_warden: { fur: '#D97236', cream: '#FFF3DF', armor: '#A8323E', tunic: '#333B4A', leather: '#5A3A22', metal: '#D4A24C', iron: '#3A414A', hair: '#3B2820', gem: '#FF9E2C' },
        arctic_sentinel: { fur: '#DCE4EE', cream: '#F7FAFD', armor: '#2F6FD6', tunic: '#2A3342', leather: '#475060', metal: '#B8C4D0', iron: '#323A46', hair: '#262A34', gem: '#00E5FF' },
        jade_shrine: { fur: '#C96532', cream: '#FFF4E0', armor: '#2E6F52', tunic: '#3A2E2B', leather: '#5C3C24', metal: '#E0B254', iron: '#384048', hair: '#2D2420', gem: '#3FB950' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_warden;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        earH: 0.19 * S,
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.54, metalness: 0.02 });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.60, metalness: 0.02 });
    const matArmor = makeMat('mat_guard_armor', 'primary_surface', { color: pal.armor, roughness: 0.34, metalness: 0.24, hdrClearcoat: 0.42 });
    const matTunic = makeMat('mat_guard_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_guard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_guard_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_guard_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.0 });
    const matGem = makeMat('mat_guard_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_fox_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter - w * 0.04, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.moveTo(cx, cy + h * 0.25);
        ctx.lineTo(cx - w * 0.24, cy - h * 0.04);
        ctx.lineTo(cx - w * 0.18, cy - h * 0.28);
        ctx.lineTo(cx - w * 0.04, cy - h * 0.10);
        ctx.lineTo(cx + w * 0.04, cy - h * 0.10);
        ctx.lineTo(cx + w * 0.18, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.03, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_warden;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_guard_armor) matByName.mat_guard_armor.color.set(p.armor);
        if (matByName.mat_guard_tunic) matByName.mat_guard_tunic.color.set(p.tunic);
        if (matByName.mat_guard_leather) matByName.mat_guard_leather.color.set(p.leather);
        if (matByName.mat_guard_metal) matByName.mat_guard_metal.color.set(p.metal);
        if (matByName.mat_guard_iron) matByName.mat_guard_iron.color.set(p.iron);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_guard_gem) {
            matByName.mat_guard_gem.color.set(g);
            setDayEmissive(matByName.mat_guard_gem, g, 0.25);
            setNightEmissive(matByName.mat_guard_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & torso base
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    trunk.torsoPivot.add(markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTunic)));

    // Layered garments (3 conformed shells max)
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('guard_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, yFrac] of [0.54, 0.72].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.012 * S, ribY + 0.012 * S, { isTrimBand: true, thickness: 0.010 * S });
        const ribMesh = markNamedPart(makeMesh(`cuirass_rib_${idx + 1}`, ribGeo, matMetal));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    // Chest circular emblem bezel + decal
    const rMedallion = 0.042 * S;
    const medPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        medPts.push([Math.cos(a) * rMedallion, Math.sin(a) * rMedallion]);
    }
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.003 * S);
    const medGeo = makeBeveledExtrude(medPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const medMesh = makeMesh('chest_medallion', medGeo, matMetal);
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', medMesh, matCrestDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    // Waist belt, buckle & asymmetric hip gear
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.032 * S, 0.028 * S, 0.018 * S, 0.007 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    // Asymmetric diagonal bandolier strap (Hero Asymmetry #1)
    const bandGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.66, L.torsoH * 0.90, 0.015 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.035 * S],
        { inBackMountSpace: false, clearance: 0.026 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(makeMesh('chest_bandolier', bandGeo, matLeather));
    bandGeo.dispose();

    // Asymmetric left leather pouch & right lacquered hip tasset (Hero Asymmetry #2)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.42, 0.014 * S);
    const hipPouch = makeMesh('hip_pouch_l', makeRoundedBox(0.058 * S, 0.082 * S, 0.068 * S, 0.014 * S, 2, 2.4), matLeather);
    hipPouch.position.set(pouchPos[0], 0.04 * S, pouchPos[2]);
    hipPouch.rotation.set(0, 0.25, -0.08);
    trunk.hipsPivot.add(hipPouch);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, 0.046 * S, pouchPos[2] + 0.012 * S);
    trunk.hipsPivot.add(pouchClasp);

    const tassetPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.46, 0.012 * S);
    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.13 * S, 0.016 * S, 3.2 / Math.max(0.05, 0.11 * S), 0.8, { oval: 0.35 }), 0.10);
    const hipTasset = makeMesh('hip_tasset_r', tassetGeo, matArmor);
    hipTasset.position.set(tassetPos[0], 0.025 * S, tassetPos[2]);
    hipTasset.rotation.set(0, -Math.PI * 0.5, 0.12);
    trunk.hipsPivot.add(hipTasset);
    tassetGeo.dispose();

    // Back-3/4 focal anchor: ceremonial guard scroll case & shrine lantern crest
    const backAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.002 * S);
    const backPlate = makeMesh('back_crest_plate', makeRoundedBox(0.16 * S, 0.14 * S, 0.032 * S, 0.010 * S, 2, 2.4), matArmor);
    backPlate.position.set(0, trunk.toUpperTorsoY(backAnchor[1]), backAnchor[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);

    const scrollGeo = makeLatheProfile([
        [0, -0.105 * S], [0.028 * S, -0.105 * S], [0.032 * S, -0.09 * S],
        [0.028 * S, 0], [0.032 * S, 0.09 * S], [0.028 * S, 0.105 * S], [0, 0.105 * S]
    ], 14);
    const scrollCase = makeMesh('back_scroll_case', scrollGeo, matLeather);
    scrollCase.rotation.set(0, 0, Math.PI * 0.5 - 0.22);
    scrollCase.position.set(0, trunk.toUpperTorsoY(backAnchor[1] + 0.01 * S), backAnchor[2] - 0.036 * S);
    trunk.upperTorsoHost.add(scrollCase);
    scrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const capMesh = makeMesh(`back_scroll_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.4), matMetal);
        capMesh.position.set(sgn * 0.096 * S, trunk.toUpperTorsoY(backAnchor[1] + 0.01 * S - sgn * 0.021 * S), backAnchor[2] - 0.036 * S);
        capMesh.rotation.set(0, 0, -0.22);
        trunk.upperTorsoHost.add(capMesh);
    }

    const backLantern = makeMesh('back_spirit_core', makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.05 }), matGem, false);
    backLantern.position.set(0, trunk.toUpperTorsoY(backAnchor[1] - 0.052 * S), backAnchor[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backLantern);

    // Neck column + sculpted guard collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.014 * S],
        [0.084 * S, 0.036 * S], [0.068 * S, 0.040 * S], [0, 0.040 * S]
    ], 18);
    const neckCollar = makeMesh('guard_neck_collar', collarGeo, matCream);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    // Head, stylized eyes, blush, fox cheek tufts & 6-channel facial morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45, amp: 0.02 });
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.005 * S });
        blushGeo.dispose();

        // Cream fox cheek fluff tufts (mounted on lateral cheeks away from eyes/mouth)
        const cPos = evalVinylHeadPoint(L.headH, sgn * 78, -16, -0.012 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.042 * S, -0.012 * S, 0.012 * S], [sgn * 0.072 * S, -0.024 * S, 0.004 * S]],
            [0.032 * S, 0.022 * S, 0.005 * S], 10, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] }
        );
        const cheekTuft = makeMesh(`cheek_tuft_${tag}`, tuftGeo, matCream);
        cheekTuft.position.set(cPos[0], L.headH * 0.46 + cPos[1], cPos[2]);
        trunk.headPivot.add(cheekTuft);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matHair, lip: matHair }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'half_helm',
        underHelmet: headgearStyle === 'half_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Articulated tall fox ears (autonomous Beastkin ear_l/r_pivot)
    const rEarBase = 0.052 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eAnchor = evalVinylHeadPoint(L.headH, sgn * 50, 56, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [eAnchor[0], L.headH * 0.46 + eAnchor[1], eAnchor[2]], {
            role: 'ear_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 24], z: [-20, 20] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.12, sgn * 0.24, -sgn * 0.30] });

        const outerEarGeo = makeLatheProfile([
            [0, -0.018 * S], [rEarBase * 0.85, -0.012 * S], [rEarBase, 0.032 * S],
            [rEarBase * 0.72, L.earH * 0.56], [rEarBase * 0.28, L.earH * 0.86], [0, L.earH]
        ], 12, [0.82, 1.0, 0.52]);
        earOffset.add(markNamedPart(makeMesh(`fox_ear_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarGeo = makeLatheProfile([
            [0, 0.01 * S], [rEarBase * 0.54, 0.025 * S], [rEarBase * 0.36, L.earH * 0.55], [0, L.earH * 0.78]
        ], 10, [0.76, 1.0, 0.26]);
        const innerEar = makeMesh(`fox_ear_inner_${side}`, innerEarGeo, matCream);
        innerEar.position.set(0, 0, 0.014 * S);
        earOffset.add(innerEar);
        innerEarGeo.dispose();

        const tipEarGeo = makeLatheProfile([
            [0, L.earH * 0.68], [rEarBase * 0.44, L.earH * 0.72], [rEarBase * 0.22, L.earH * 0.90], [0, L.earH * 1.03]
        ], 10, [0.84, 1.0, 0.54]);
        earOffset.add(makeMesh(`fox_ear_tip_${side}`, tipEarGeo, matHair));
        tipEarGeo.dispose();

        if (side === 'l') {
            const earRing = makeMesh('ear_ring_l', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 14), matMetal);
            earRing.position.set(rEarBase * 0.68, L.earH * 0.36, 0.006 * S);
            earRing.rotation.set(0, Math.PI * 0.5, 0.25);
            earOffset.add(earRing);
        }
    }

    // Headgear structure knob: open_crest | half_helm | bandana
    if (headgearStyle === 'half_helm') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'open_face', faceOpenHalfWDeg: 60, faceTopElevDeg: 24,
            crownRidge: 0.016 * S, brimWidth: 0.016 * S
        });
        const helmMesh = markNamedPart(makeMesh('guard_half_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.036 * S);
        const crestPts = [[-0.048 * S, 0.038 * S], [-0.018 * S, 0.008 * S], [0, -0.014 * S], [0.018 * S, 0.008 * S], [0.048 * S, 0.038 * S], [0.022 * S, -0.012 * S], [0, -0.028 * S], [-0.022 * S, -0.012 * S]];
        const crestGeo = makeBeveledExtrude(crestPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const crestMesh = makeMesh('helm_brow_crest', crestGeo, matMetal);
        crestMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const helmGem = makeMesh('helm_crest_gem', makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matGem, false);
        helmGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] - 0.006 * S, browPt[2] + 0.012 * S);
        trunk.headPivot.add(helmGem);
    } else if (headgearStyle === 'open_crest') {
        const bandPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -76 + (152 * i) / 12;
            const p = evalVinylHeadPoint(L.headH, az, 26, 0.016 * S);
            bandPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.009 * S, 0.013 * S, 0.009 * S], 20, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('guard_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 30, 0.022 * S);
        const vCrestPts = [[-0.055 * S, 0.048 * S], [-0.016 * S, 0.010 * S], [0, -0.016 * S], [0.016 * S, 0.010 * S], [0.055 * S, 0.048 * S], [0.024 * S, -0.010 * S], [0, -0.026 * S], [-0.024 * S, -0.010 * S]];
        const vCrestGeo = makeBeveledExtrude(vCrestPts, 0.012 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const vCrest = makeMesh('circlet_crest', vCrestGeo, matMetal);
        vCrest.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(vCrest);
        vCrestGeo.dispose();

        const cGem = makeMesh('circlet_gem', makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGem, false);
        cGem.position.set(browPt[0], L.headH * 0.46 + browPt[1] - 0.004 * S, browPt[2] + 0.010 * S);
        trunk.headPivot.add(cGem);
    } else {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const p = evalVinylHeadPoint(L.headH, az, 25, 0.015 * S);
            bandPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 28, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0], closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('guard_bandana', bandGeo, matArmor)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 22, 0.022 * S);
        const knotMesh = makeMesh('bandana_knot', makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08 }), matArmor);
        knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);

        for (const sgn of [-1, 1]) {
            const tailPts = [
                [knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.042 * S, L.headH * 0.46 + knotPt[1] - 0.055 * S, knotPt[2] - 0.045 * S],
                [knotPt[0] + sgn * 0.072 * S, L.headH * 0.46 + knotPt[1] - 0.13 * S, knotPt[2] - 0.072 * S]
            ];
            const btGeo = makeTaperedTube(tailPts, [0.016 * S, 0.020 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1] });
            trunk.headPivot.add(makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, btGeo, matArmor));
            btGeo.dispose();
        }
    }

    // Fluffy skinned fox tail (autonomous Beastkin tail_pivot -> tail_1..3_bone)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -L.torsoD * 0.44], {
        role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 32], y: [-38, 38] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.02 * S, -0.14 * S],
        [0, 0.03 * S, -0.32 * S],
        [0, 0.14 * S, -0.46 * S],
        [0, 0.24 * S, -0.52 * S]
    ];
    const tailRadii = [0.040 * S, 0.078 * S, 0.104 * S, 0.074 * S, 0.022 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 12
    });
    for (const bone of tailRig.bones) {
        registerJoint(bone, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-28, 28] } });
    }
    const tailTipGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, scaleX: 0.86, scaleY: 1.18, scaleZ: 0.86, amp: 0.08 });
    const tailTip = makeMesh('fox_tail_tip', tailTipGeo, matCream);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1] - 0.012 * S, tailRig.tipLocalPos[2] + 0.012 * S);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Arms, bracers, hands, sockets & tiered pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const elbowGuard = makeMesh(`elbow_guard_${side}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.048 * S, 0.014 * S, 2, 2.4), matMetal);
        elbowGuard.position.set(0, -0.018 * S, -0.036 * S);
        arm.lowerAttachFrame.add(elbowGuard);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const padGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.45, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
            arm.upperAttachFrame.add(makeMesh(`shoulder_pad_${side}`, padGeo, matLeather));
            padGeo.dispose();
        } else {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.68 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.4), matMetal);
            pTrim.position.set(sgn * (pW * 0.56), -0.010 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.42);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.55 }), 0.10);
                const subMesh = makeMesh(`pauldron_sub_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.52), -0.036 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // Legs, greaves & stylized guard boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.12, yEndFrac: 0.68, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.005 * S });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, shinGeo, matArmor));
        shinGeo.dispose();

        const kneeCap = makeMesh(`knee_guard_${side}`, makeRoundedBox(0.062 * S, 0.066 * S, 0.044 * S, 0.016 * S, 2, 2.4), matMetal);
        kneeCap.position.set(0, -0.016 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneeCap);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Mandatory + role sockets & analytical capsule collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, 0.15], {
        accepts: ['weapon_melee']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}