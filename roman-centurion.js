// Asset: roman_centurion | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Lorica Segmentata, Transverse Crista Galea, Pteruges, Skinned Sagum Cape & SPQR Phalera

export const meta = {
    id: 'roman_centurion',
    name: 'Roman Centurion',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'roman', 'centurion', 'paladin', 'knight', 'greco_roman', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_crimson', options: ['imperial_crimson', 'praetorian_gold', 'iron_legion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'transverse_crest', options: ['transverse_crest', 'open_galea', 'laurel_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Centurion',
            values: { colorway: 'imperial_crimson', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'transverse_crest', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Decurion',
            values: { colorway: 'iron_legion', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'open_galea', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Primus Pilus',
            values: { colorway: 'praetorian_gold', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'transverse_crest', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Watch',
            values: { colorway: 'iron_legion', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'open_galea', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Triumph Tribune',
            values: { colorway: 'praetorian_gold', accentColor: '#C93B4B', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'laurel_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['roman_gladius_sword', 'legionary_scutum_shield', 'roman_pilum_javelin', 'roman_triumphal_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'praetorian_gold', 'iron_legion'], 'imperial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['transverse_crest', 'open_galea', 'laurel_crown'], 'transverse_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: {
            tunic: '#B82E3A', crest: '#C93B4B', steel: '#B8C4D0', brass: '#D4A24C',
            leather: '#5A3A22', skin: '#F4C6A8', hair: '#3B2820', sole: '#343942', gem: '#FF9E2C'
        },
        praetorian_gold: {
            tunic: '#5E2B6B', crest: '#FFF6E5', steel: '#C9D2DC', brass: '#E3B448',
            leather: '#4A2E1B', skin: '#F2C1A0', hair: '#2B2420', sole: '#2D3138', gem: '#FF3B6B'
        },
        iron_legion: {
            tunic: '#8E3535', crest: '#D84A3E', steel: '#7D8794', brass: '#C09142',
            leather: '#443022', skin: '#EBC0A2', hair: '#282C34', sole: '#262A32', gem: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrest = makeMat('mat_char_crest', 'cloth_accent', { color: pal.crest, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_char_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.05 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPhaleraDecal = makeCanvasDecal('mat_phalera_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#8C1D24';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F6D365';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE082';
        ctx.font = `bold ${Math.round(w * 0.22)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + w * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_crest) matByName.mat_char_crest.color.set(p.crest);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.18);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTunic);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('lorica_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const bandYList = [0.22 * S, 0.29 * S, 0.36 * S];
    for (const [idx, by] of bandYList.entries()) {
        const bandGeo = makeConformedGarmentShell(torsoSpec, by - 0.022 * S, by + 0.022 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        const bandMesh = markNamedPart(makeMesh(`lorica_band_${idx}`, bandGeo, idx === 1 ? matBrass : matSteel));
        trunk.torsoPivot.add(bandMesh);
        bandGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cingulum_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('cingulum_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const beltGem = makeMesh('cingulum_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const phaleraPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rMedallion = 0.052 * S;
    const phaleraGeo = makeLatheProfile([
        [0, 0], [rMedallion * 0.96, 0], [rMedallion, 0.008 * S],
        [rMedallion * 0.94, 0.016 * S], [0, 0.016 * S]
    ], 18);
    phaleraGeo.rotateX(Math.PI * 0.5);
    const phaleraMesh = markNamedPart(makeMesh('chest_phalera', phaleraGeo, matBrass));
    phaleraMesh.position.set(phaleraPos[0], trunk.toUpperTorsoY(phaleraPos[1]), phaleraPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(phaleraMesh);
    phaleraGeo.dispose();

    mountSurfaceDecal('spqr_medallion_decal', phaleraMesh, matPhaleraDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const subPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, sgn * 0.48, 0.006 * S);
        const subGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        subGeo.rotateX(Math.PI * 0.5);
        const subMedal = makeMesh(`chest_medal_${sgn > 0 ? 'l' : 'r'}`, subGeo, matBrass);
        subMedal.position.set(subPos[0], trunk.toUpperTorsoY(subPos[1]), subPos[2] - 0.004 * S);
        subMedal.rotation.y = sgn * 0.42;
        trunk.upperTorsoHost.add(subMedal);
        subGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.004 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.10);
    const backPlate = makeMesh('lorica_back_clasp', backPlateGeo, matBrass);
    backPlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] + 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.45, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, 1.38, 0.008 * S);
    const balteusGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('balteus_sword_strap', balteusGeo, matLeather)));
    balteusGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.084 * S, 0.072 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, 0.05 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.2);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.044 * S, 0.055 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const pterugesCount = 8;
    for (let i = 0; i < pterugesCount; i++) {
        const ang = (i / pterugesCount) * Math.PI * 2 + Math.PI / pterugesCount;
        const px = Math.sin(ang) * (pelvisW * 0.5 + 0.010 * S);
        const pz = Math.cos(ang) * (pelvisD * 0.5 + 0.010 * S);
        const stripGeo = makeRoundedBox(0.048 * S, 0.145 * S, 0.014 * S, 0.005 * S, 2, 2.3);
        const strip = makeMesh(`pteruges_strip_${i}`, stripGeo, matLeather);
        strip.position.set(px, -0.025 * S, pz);
        strip.rotation.set(Math.cos(ang) * -0.14, ang, Math.sin(ang) * 0.14);
        trunk.hipsPivot.add(strip);
        stripGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 8);
        studGeo.rotateX(Math.PI * 0.5);
        const stud = makeMesh(`pteruges_stud_${i}`, studGeo, matBrass, false);
        stud.position.set(Math.sin(ang) * (pelvisW * 0.5 + 0.022 * S), -0.072 * S, Math.cos(ang) * (pelvisD * 0.5 + 0.022 * S));
        stud.rotation.y = ang;
        trunk.hipsPivot.add(stud);
        studGeo.dispose();
    }

    for (const [idx, ox] of [-0.042 * S, 0, 0.042 * S].entries()) {
        const apronGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.014 * S, 0.005 * S, 2, 2.3);
        const apron = makeMesh(`cingulum_apron_${idx}`, apronGeo, matBrass);
        apron.position.set(ox, -0.03 * S, pelvisD * 0.5 + 0.024 * S);
        apron.rotation.x = -0.08;
        trunk.hipsPivot.add(apron);
        apronGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const focaleGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.088 * S, 0.020 * S],
        [0.076 * S, 0.044 * S], [0.064 * S, 0.050 * S], [0, 0.050 * S]
    ], 16);
    const focaleMesh = markNamedPart(makeMesh('neck_focale', focaleGeo, matTunic));
    focaleMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(focaleMesh);
    focaleGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#4A3728', pupilShape: 'round', highlightStyle: 'single', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.020 * S, 0.005 * S], [0, 0.005 * S]
        ], 10);
        blushGeo.rotateX(Math.PI * 0.5);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'laurel_crown'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'transverse_crest' || headgearStyle === 'open_galea') {
        const helmCfg = {
            style: 'combat_helm',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 24,
            faceBotElevDeg: -38,
            expand: 1.07,
            crownExpand: 1.09,
            backExpand: 1.08,
            wallThick: 0.016 * S,
            browPeak: 0.016 * S,
            browOverhang: 0.020 * S,
            napeDropDeg: 22,
            napeFlare: 0.028 * S,
            cheekDropDeg: 18
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('galea_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -62 + (i / 8) * 124;
            const pt = evalVinylHeadPoint(L.headH, az, 27, 0.028 * S);
            browPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const browGeo = makeTaperedTube(browPts, 0.015 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('galea_brow_band', browGeo, matBrass));
        browGeo.dispose();

        const napePts = [];
        for (let i = 0; i <= 8; i++) {
            const az = 128 + (i / 8) * 104;
            const pt = evalVinylHeadPoint(L.headH, az, -26, 0.036 * S);
            napePts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const napeGeo = makeTaperedTube(napePts, 0.016 * S, 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('galea_nape_guard', napeGeo, matBrass));
        napeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const chkPt = evalVinylHeadPoint(L.headH, sgn * 62, -16, 0.026 * S);
            const chkGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.115 * S, 0.014 * S, 2.2 / (0.088 * S), 0.8 / (0.115 * S), { oval: 0.65 }), 0.10);
            const chkMesh = makeMesh(`galea_cheek_${sgn > 0 ? 'l' : 'r'}`, chkGeo, matSteel);
            chkMesh.position.set(chkPt[0], chkPt[1] + L.headH * 0.46, chkPt[2]);
            chkMesh.rotation.set(0.12, sgn * 1.08, -sgn * 0.10);
            trunk.headPivot.add(chkMesh);
            chkGeo.dispose();
        }

        if (headgearStyle === 'transverse_crest') {
            const crownTop = evalVinylHeadPoint(L.headH, 0, 90, 0.014 * S);
            const crownY = crownTop[1] + L.headH * 0.46;

            const stemGeo = makeLatheProfile([
                [0, -0.014 * S], [0.026 * S, -0.014 * S], [0.018 * S, 0.032 * S],
                [0.028 * S, 0.048 * S], [0, 0.048 * S]
            ], 12);
            const stemMesh = makeMesh('crest_holder_stem', stemGeo, matBrass);
            stemMesh.position.set(0, crownY, -0.012 * S);
            trunk.headPivot.add(stemMesh);
            stemGeo.dispose();

            const boxPts = [];
            for (let i = 0; i <= 10; i++) {
                const t = i / 10;
                const ang = (t - 0.5) * Math.PI * 0.88;
                boxPts.push([Math.sin(ang) * 0.23 * S, crownY + 0.044 * S - (1 - Math.cos(ang)) * 0.11 * S, -0.012 * S]);
            }
            const holderGeo = makeTaperedTube(boxPts, 0.018 * S, 18, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] });
            trunk.headPivot.add(makeMesh('crest_holder_arch', holderGeo, matBrass));
            holderGeo.dispose();

            const plumeShape = [
                [-0.28 * S, -0.06 * S], [-0.24 * S, 0.08 * S], [-0.14 * S, 0.16 * S],
                [0, 0.19 * S], [0.14 * S, 0.16 * S], [0.24 * S, 0.08 * S],
                [0.28 * S, -0.06 * S], [0.21 * S, -0.08 * S], [0.12 * S, 0.02 * S],
                [0, 0.05 * S], [-0.12 * S, 0.02 * S], [-0.21 * S, -0.08 * S]
            ];
            const plumeGeo = makeBeveledExtrude(plumeShape, 0.056 * S, 0.014 * S, {
                axis: 'z', bevelSegments: 2, cornerRadius: 0.018 * S
            });
            const plumeMesh = markNamedPart(makeMesh('centurion_transverse_crest', plumeGeo, matCrest));
            plumeMesh.position.set(0, crownY + 0.018 * S, -0.012 * S);
            trunk.headPivot.add(plumeMesh);
            plumeGeo.dispose();

            for (const sgn of [-1, 1]) {
                const finGeo = makeBeveledExtrude(plumeShape.map(([x, y]) => [x * 0.90, y * 0.88]), 0.018 * S, 0.006 * S, {
                    axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S
                });
                const finMesh = makeMesh(`crest_bristle_tier_${sgn > 0 ? 'f' : 'b'}`, finGeo, matCrest);
                finMesh.position.set(0, crownY + 0.012 * S, -0.012 * S + sgn * 0.032 * S);
                trunk.headPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    } else {
        const wreathPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -165 + (i / 14) * 330;
            const pt = evalVinylHeadPoint(L.headH, az, 33, 0.010 * S);
            wreathPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const wreathGeo = makeTaperedTube(wreathPts, 0.010 * S, 20, 8, { profile: 'round', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('laurel_crown_band', wreathGeo, matBrass)));
        wreathGeo.dispose();

        for (let i = 0; i < 12; i++) {
            const az = -140 + (i / 11) * 280;
            const leafPt = evalVinylHeadPoint(L.headH, az, 36, 0.018 * S);
            const leafGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.009 * S, 0.004 * S, 2, 2.2);
            const leaf = makeMesh(`laurel_leaf_${i}`, leafGeo, matBrass, false);
            leaf.position.set(leafPt[0], leafPt[1] + L.headH * 0.46, leafPt[2]);
            leaf.rotation.set(0.18, (az * Math.PI) / 180, (i % 2 === 0 ? 1 : -1) * 0.42);
            trunk.headPivot.add(leaf);
            leafGeo.dispose();
        }

        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 35, 0.016 * S);
        const crownGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const crownGem = makeMesh('laurel_front_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crownGemPt[0], crownGemPt[1] + L.headH * 0.46, crownGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    const limitScale = roleProfile.limitsScale ?? 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`tunic_sleeve_${side}`, sleeveGeo, matTunic));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, bracerGeo, matBrass)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const tiers = pauldronsTier === 3 ? 3 : 2;
            for (let t = 0; t < tiers; t++) {
                const pW = (0.125 + t * 0.014) * S;
                const pH = (0.128 - t * 0.012) * S;
                const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.018 * S, 2.8 / pW, 1.4 / pH, { oval: 0.70 }), 0.12);
                const pMesh = makeMesh(`pauldron_${side}_tier_${t}`, pGeo, t === 0 ? matBrass : matSteel);
                pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * (0.34 + t * 0.16));
                pMesh.position.set(sgn * (pW * 0.30 + t * 0.022 * S), (0.026 - t * 0.024) * S, 0);
                pPivot.add(pMesh);
                pGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-Math.round(35 * limitScale), Math.round(35 * limitScale)], y: [-15, 15], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.74, clearance: 0.013 * S, flareTop: 0.012 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`roman_greave_${side}`, greaveGeo, matBrass)));
        greaveGeo.dispose();

        const kneeCopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.062 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.12);
        const kneeCop = makeMesh(`knee_cop_${side}`, kneeCopGeo, matBrass);
        kneeCop.position.set(0, -0.02 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeCop);
        kneeCopGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matTunic, {
            scale: S, style: 'full_cape', length: 0.70 * S, flareZ: -0.10 * S, claspMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.02 * S, 0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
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