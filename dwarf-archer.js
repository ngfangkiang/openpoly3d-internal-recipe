// Asset: dwarf_archer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Archer: Stocky vinyl-chibi dwarven marksman with braided beard, asymmetric bandolier & modular headgear.
// Rig: biped_humanoid (lite_11 / standard_15) + skinned beard braid + pauldrons + archer sockets.

export const meta = {
    id: 'dwarf_archer',
    name: 'Dwarf Archer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'archer', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhills_green', options: ['ironhills_green', 'forge_crimson', 'frost_thane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.08, max: 1.36, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'hood', 'bare_braids'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironhills Marksman',
            values: { colorway: 'ironhills_green', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'open_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Scout',
            values: { colorway: 'ironhills_green', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bare_braids', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Forge Guard Heavy',
            values: { colorway: 'forge_crimson', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'open_helm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frostwatch Ranger',
            values: { colorway: 'frost_thane', accentColor: '#00E5FF', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Tracker',
            values: { colorway: 'forge_crimson', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'hood', nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['dwarven_recurve_bow', 'runed_arrow_quiver', 'dwarven_crossbow', 'mountain_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHoodShell,
        makeBonePivot, mountPivotAtLocal, makeTorsoConformedStrap,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhills_green', 'forge_crimson', 'frost_thane'], 'ironhills_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'hood', 'bare_braids'], 'open_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironhills_green: {
            tunic: '#3B6E4C', leather: '#5A3A22', metal: '#8A96A3', brass: '#D4A24C',
            skin: '#F2C09E', hair: '#9E4726', fur: '#7A6858', sole: '#2D2622', gem: '#FF9E2C'
        },
        forge_crimson: {
            tunic: '#8F3238', leather: '#4D3222', metal: '#6E7782', brass: '#E0AE52',
            skin: '#F0BC9A', hair: '#3B2820', fur: '#5E5048', sole: '#262220', gem: '#FF6B35'
        },
        frost_thane: {
            tunic: '#335375', leather: '#3F342E', metal: '#A8B7C7', brass: '#C9B178',
            skin: '#F4C6A8', hair: '#C8A878', fur: '#B8C2CC', sole: '#252A32', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironhills_green;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.60 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.365 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.21 * S,
        lowerArmLen: 0.20 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.28 * S,
        lowerLegLen: 0.28 * S,
        soleH: 0.048 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_dwarf_blush', 'organic_skin', { color: '#E88378', roughness: 0.48, metalness: 0.0 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_dwarf_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_dwarf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_dwarf_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_dwarf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('decal_dwarf_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.54);
        ctx.lineTo(cx, cy + rad * 0.54);
        ctx.moveTo(cx - rad * 0.34, cy - rad * 0.18);
        ctx.lineTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.34, cy - rad * 0.18);
        ctx.moveTo(cx - rad * 0.28, cy + rad * 0.26);
        ctx.lineTo(cx, cy + rad * 0.02);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.26);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhills_green;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_metal) matByName.mat_dwarf_metal.color.set(p.metal);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_fur) matByName.mat_dwarf_fur.color.set(p.fur);
        if (matByName.mat_dwarf_skin) matByName.mat_dwarf_skin.color.set(p.skin);
        if (matByName.mat_dwarf_gem) {
            matByName.mat_dwarf_gem.color.set(g);
            setDayEmissive(matByName.mat_dwarf_gem, g, 0.22);
            setNightEmissive(matByName.mat_dwarf_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matMetal));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.026 * S, 0.012 * S, 2, 2.5), 0.14);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.009 * S, 2, 2.4);
    const beltGem = makeMesh('belt_rune_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const rMedallion = 0.044 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion * 1.04, 0.009 * S], [rMedallion * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const chestMedallion = makeMesh('chest_rune_medallion', medGeo, matBrass);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    mountSurfaceDecal('decal_chest_rune', chestMedallion, runeDecalMat, [rMedallion * 1.68, rMedallion * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.018 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.018 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('archer_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, u] of [0.25, 0.55, 0.80].entries()) {
        const yS = (0.11 + (L.torsoH * 0.90 - 0.11) * u) * S;
        const angS = -1.15 + (0.92 + 1.15) * u;
        const pS = torsoSpec.evalOuterSurfaceAt(yS, angS, 0.024 * S);
        const studGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const stud = makeMesh(`bandolier_stud_${idx}`, studGeo, matBrass, false);
        stud.position.set(pS[0], pS[1], pS[2]);
        stud.rotation.y = angS;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.52, 0.012 * S);
    const pouchBodyGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.084 * S, 0.014 * S, 2, 2.3);
    const pouchBody = makeMesh('hip_pouch_r', pouchBodyGeo, matLeather);
    pouchBody.position.set(pouchAnchor[0] - 0.016 * S, pouchAnchor[1], pouchAnchor[2]);
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.088 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap_r', pouchFlapGeo, matTunic);
    pouchFlap.position.set(pouchAnchor[0] - 0.018 * S, pouchAnchor[1] + 0.028 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchAnchor[0] - 0.048 * S, pouchAnchor[1] + 0.010 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.68, 0.008 * S);
    const backZ = backSlice.cz - backSlice.rz;
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * buildWidth * 0.85, 0.19 * S, 0.036 * S, 0.012 * S, 2, 2.4), 0.12);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matMetal));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.010 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    for (const [idx, yOff] of [-0.052, 0.052].entries()) {
        const bracketGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.034 * S, 0.006 * S, 2, 2.4);
        const bracket = makeMesh(`quiver_bracket_${idx}`, bracketGeo, matBrass);
        bracket.position.set(-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.68 + yOff * S), backZ - 0.024 * S);
        bracket.rotation.z = -0.28;
        trunk.upperTorsoHost.add(bracket);
        bracketGeo.dispose();
    }

    const bedrollSlice = torsoSpec.evalOuterAtY(0.12 * S, 0.012 * S);
    const bedrollZ = bedrollSlice.cz - bedrollSlice.rz - 0.038 * S;
    const rBedroll = 0.048 * S;
    const bedrollW = 0.24 * S * buildWidth * 0.82;
    const bedrollGeo = makeLatheProfile([
        [0, -bedrollW * 0.5], [rBedroll * 0.82, -bedrollW * 0.5], [rBedroll, -bedrollW * 0.42],
        [rBedroll * 1.04, 0], [rBedroll, bedrollW * 0.42], [rBedroll * 0.82, bedrollW * 0.5], [0, bedrollW * 0.5]
    ], 14);
    const bedrollMesh = markNamedPart(makeMesh('ranger_bedroll_pack', bedrollGeo, matFur));
    bedrollMesh.rotation.z = Math.PI * 0.5;
    bedrollMesh.position.set(0, 0.115 * S, bedrollZ);
    trunk.torsoPivot.add(bedrollMesh);
    bedrollGeo.dispose();

    for (const [idx, xFrac] of [-0.28, 0.28].entries()) {
        const bStrapGeo = new THREE.TorusGeometry(rBedroll + 0.006 * S, 0.008 * S, 8, 16);
        const bStrap = makeMesh(`bedroll_strap_${idx}`, bStrapGeo, matLeather, false);
        bStrap.rotation.y = Math.PI * 0.5;
        bStrap.position.set(bedrollW * xFrac, 0.115 * S, bedrollZ);
        trunk.torsoPivot.add(bStrap);
        bStrapGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    const rCollar = 0.098 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar * 1.12, trunk.toUpperTorsoY(L.torsoH - 0.006 * S) + Math.cos(a) * 0.006 * S, Math.cos(a) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.032 * S, 18, 10, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('fur_neck_collar', collarGeo, matFur)));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.45 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.004 * S
        });
        blushGeo.dispose();

        const bP0 = evalVinylHeadPoint(L.headH, sgn * 8, 11, 0.010 * S);
        const bP1 = evalVinylHeadPoint(L.headH, sgn * 22, 14, 0.012 * S);
        const bP2 = evalVinylHeadPoint(L.headH, sgn * 36, 9, 0.006 * S);
        const browGeo = makeTaperedTube([
            [bP0[0], bP0[1] + L.headH * 0.46, bP0[2]],
            [bP1[0], bP1[1] + L.headH * 0.46, bP1[2]],
            [bP2[0], bP2[1] + L.headH * 0.46, bP2[2]]
        ], [0.015 * S, 0.018 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair));
        browGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.018 * S);
    const beardGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.08, freq: 3.2, scaleX: 1.18, scaleY: 1.05, scaleZ: 0.76, seed: 17 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, chinPt[1] + L.headH * 0.46 - 0.045 * S, chinPt[2] + 0.025 * S);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const beardSyncList = [{ mesh: beardMain, partRole: 'beard' }];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -28, 0.014 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 24, -32, 0.022 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 44, -40, 0.018 * S);
        const m3 = evalVinylHeadPoint(L.headH, sgn * 54, -52, 0.014 * S);
        const mGeo = makeTaperedTube([
            [m0[0], m0[1] + L.headH * 0.46, m0[2]],
            [m1[0], m1[1] + L.headH * 0.46, m1[2]],
            [m2[0], m2[1] + L.headH * 0.46, m2[2]],
            [m3[0], m3[1] + L.headH * 0.46, m3[2]]
        ], [0.022 * S, 0.028 * S, 0.022 * S, 0.012 * S], 10, 8);
        const mMesh = makeMesh(`dwarf_moustache_${side}`, mGeo, matHair);
        trunk.headPivot.add(mMesh);
        mGeo.dispose();
        beardSyncList.push({ mesh: mMesh, partRole: 'beard' });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: beardSyncList
    });

    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [0, chinPt[1] + L.headH * 0.46 - 0.09 * S, chinPt[2] + 0.048 * S], {
        role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 35], z: [-22, 22] }
    });
    const braidRig = makeSkinnedTube('dwarf_beard_braid', [
        [0, 0.02 * S, -0.01 * S],
        [0, -0.06 * S, 0.015 * S],
        [0, -0.15 * S, 0.022 * S],
        [0, -0.23 * S, 0.010 * S]
    ], [0.056 * S, 0.046 * S, 0.036 * S, 0.018 * S], matHair, {
        boneCount: 2, bonePrefix: 'braid', parent: braidPivot, tubularSeg: 12, radialSeg: 10
    });
    for (const bBone of braidRig.bones) {
        registerJoint(bBone, { role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 30], z: [-18, 18] } });
    }
    const rClasp = 0.042 * S;
    const claspGeo = new THREE.CylinderGeometry(rClasp, rClasp * 0.94, 0.030 * S, 10);
    const beardClasp = makeMesh('beard_brass_clasp', claspGeo, matBrass);
    beardClasp.position.set(0, -0.04 * S, 0.008 * S);
    braidRig.tipBone.add(beardClasp);
    claspGeo.dispose();

    if (headgearStyle === 'open_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 30,
            crownExpand: 1.07,
            sideExpand: 1.06,
            backExpand: 1.06,
            wallThick: 0.018 * S,
            browPeak: 0.016 * S,
            cheekDropDeg: 26,
            napeDropDeg: 32
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dwarf_open_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 44, 0.026 * S),
            evalVinylHeadPoint(L.headH, 0, 68, 0.044 * S),
            evalVinylHeadPoint(L.headH, 0, 90, 0.048 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.040 * S),
            evalVinylHeadPoint(L.headH, 180, 24, 0.026 * S)
        ].map((p) => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.024 * S, 0.020 * S, 0.012 * S], 14, 8, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_brass_crest', crestGeo, matBrass)));
        crestGeo.dispose();

        for (const [idx, az] of [-44, -22, 0, 22, 44].entries()) {
            const rPt = evalVinylHeadPoint(L.headH, az, 33, 0.024 * S);
            const rGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 8);
            const rivet = makeMesh(`helm_brow_rivet_${idx}`, rGeo, matBrass, false);
            rivet.position.set(rPt[0], rPt[1] + L.headH * 0.46, rPt[2]);
            rivet.rotation.x = Math.PI * 0.5;
            trunk.headPivot.add(rivet);
            rGeo.dispose();
        }
    } else if (headgearStyle === 'hood') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed',
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 32,
            expand: 1.08,
            wallThick: 0.018 * S,
            tailLength: 0.20 * S,
            tailDroop: 0.10 * S
        });
        const hoodMesh = markNamedPart(makeMesh('dwarf_ranger_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const hoodPinPt = evalVinylHeadPoint(L.headH, 0, 36, 0.028 * S);
        const hoodPinGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const hoodPin = makeMesh('hood_brass_pin', hoodPinGeo, matBrass, false);
        hoodPin.position.set(hoodPinPt[0], hoodPinPt[1] + L.headH * 0.46, hoodPinPt[2]);
        trunk.headPivot.add(hoodPin);
        hoodPinGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.014 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, 0.012 * S, 24, 8, { closed: true, profile: 'strap' });
        trunk.headPivot.add(markNamedPart(makeMesh('dwarf_brow_circlet', circGeo, matBrass)));
        circGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.064 * S,
            rJoint: 0.054 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.60, yEndFrac: 0.96, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, upperCuffGeo, matFur));
        upperCuffGeo.dispose();

        const isBowArm = side === 'l';
        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: isBowArm ? 0.14 : 0.30,
            yEndFrac: 0.88,
            clearance: isBowArm ? 0.018 * S : 0.014 * S,
            flareTop: isBowArm ? 0.014 * S : 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`archer_bracer_${side}`, bracerGeo, isBowArm ? matLeather : matMetal)));
        bracerGeo.dispose();

        if (isBowArm) {
            const guardGeo = makeRoundedBox(0.022 * S, 0.10 * S, 0.052 * S, 0.006 * S, 2, 2.4);
            const guardMesh = makeMesh('bow_arm_brass_guard', guardGeo, matBrass, false);
            guardMesh.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0.012 * S);
            arm.lowerAttachFrame.add(guardMesh);
            guardGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.026 * S, 0.024 * S, pH * 0.78, 0.006 * S, 2, 2.4);
            const pTrim = makeMesh(`pauldron_ridge_${side}`, pTrimGeo, matBrass, false);
            pTrim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, pH * 0.82, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier3_plate_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.55);
                subMesh.position.set(sgn * (pW * 0.52), -0.026 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        } else {
            const capGeo = makeCurvedPatch(0.105 * S, 0.115 * S, 0.018 * S, 22, 11, { oval: 0.76 });
            const capMesh = makeMesh(`shoulder_leather_cap_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            capMesh.position.set(sgn * 0.042 * S, 0.018 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.074 * S,
            rJoint: 0.062 * S,
            rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.032 * S, 0.012 * S, 2, 2.4), 0.12);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneePad.position.set(0, -0.015 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), backZ - 0.028 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-0.04 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ - 0.036 * S], [0, Math.PI, -0.28], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_archer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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