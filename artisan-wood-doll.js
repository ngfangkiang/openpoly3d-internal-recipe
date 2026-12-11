// Asset: artisan_wood_doll | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi handcrafted wood doll
// Features: turned-wood ball joints, painted folk medallion, brass back wind-up key, 3 headgear variants

export const meta = {
    id: 'artisan_wood_doll',
    name: 'Artisan Wood Doll',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'doll', 'wood', 'toy', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'cherry_kokeshi', 'midnight_puppet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'carved_bob', options: ['carved_bob', 'ribbon_bonnet', 'feather_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Doll', values: { colorway: 'warm_oak', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'carved_bob', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Kokeshi', values: { colorway: 'cherry_kokeshi', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'carved_bob', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marionette', values: { colorway: 'warm_oak', accentColor: '#D4A24C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'feather_cap', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Puppet', values: { colorway: 'midnight_puppet', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ribbon_bonnet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Feather Cap Toy', values: { colorway: 'cherry_kokeshi', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'feather_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_toy_sword', 'carved_puppet_stage', 'brass_windup_box', 'artisan_workbench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHoodShell, makeFeatherGeo, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'cherry_kokeshi', 'midnight_puppet'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['carved_bob', 'ribbon_bonnet', 'feather_cap'], 'carved_bob');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        warm_oak: { wood: '#C9986B', woodDark: '#7C4F2B', cloth: '#C93B4B', leather: '#5A3A22', brass: '#D4A24C', hair: '#4B2E1E', blush: '#FF8A80', gem: '#FF9E2C', iris: '#4A6FA5' },
        cherry_kokeshi: { wood: '#DFB690', woodDark: '#8E4B3A', cloth: '#2F6FD6', leather: '#6E4726', brass: '#E2B454', hair: '#262A34', blush: '#FF7B7B', gem: '#FF3B6B', iris: '#3B2820' },
        midnight_puppet: { wood: '#A88264', woodDark: '#4D382B', cloth: '#2E384D', leather: '#2A2220', brass: '#B8C4D0', hair: '#232732', blush: '#E07A7A', gem: '#00E5FF', iris: '#00B8D4' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rMedallion: 0.046 * S, rKeyLoop: 0.042 * S
    });

    const matWood = makeMat('mat_doll_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_doll_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matCloth = makeMat('mat_doll_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_doll_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_doll_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_doll_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_doll_blush', 'organic_skin', { color: pal.blush, roughness: 0.52, metalness: 0.02 });
    const matGem = makeMat('mat_doll_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_doll_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cloth;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(ang) * rOut * 0.38, cy + Math.sin(ang) * rOut * 0.38, rOut * 0.18, rOut * 0.10, ang, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_doll_wood) matByName.mat_doll_wood.color.set(p.wood);
        if (matByName.mat_doll_wood_dark) matByName.mat_doll_wood_dark.color.set(p.woodDark);
        if (matByName.mat_doll_cloth) matByName.mat_doll_cloth.color.set(p.cloth);
        if (matByName.mat_doll_leather) matByName.mat_doll_leather.color.set(p.leather);
        if (matByName.mat_doll_brass) matByName.mat_doll_brass.color.set(p.brass);
        if (matByName.mat_doll_hair) matByName.mat_doll_hair.color.set(p.hair);
        if (matByName.mat_doll_blush) matByName.mat_doll_blush.color.set(p.blush);
        if (matByName.mat_doll_gem) {
            matByName.mat_doll_gem.color.set(g);
            setDayEmissive(matByName.mat_doll_gem, g, 0.22);
            setNightEmissive(matByName.mat_doll_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matWoodDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('doll_torso', torsoSpec.makeTorsoGeo(), matWood));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const bibGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
    const bibMesh = markNamedPart(makeMesh('doll_chest_bib', bibGeo, matWoodDark));
    bibMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bibMesh);
    bibGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const buckleFrame = makeMesh('doll_belt_buckle', buckleFrameGeo, matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('doll_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.08, -0.002 * S);
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.012 * S], [L.rMedallion * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 20);
    const medMesh = markNamedPart(makeMesh('doll_chest_medallion', medGeo, matBrass));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('doll_medallion_decal', medMesh, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.35, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.030 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doll_artisan_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.086 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('doll_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.090 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('doll_pouch_flap', pouchFlapGeo, matWoodDark);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.032 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchPinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8);
    const pouchPin = makeMesh('doll_pouch_clasp', pouchPinGeo, matBrass, false);
    pouchPin.rotation.z = Math.PI * 0.5;
    pouchPin.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] + 0.024 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchPin);
    pouchPinGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, -0.006 * S);
    const escGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 18);
    const escMesh = markNamedPart(makeMesh('windup_escutcheon', escGeo, matBrass));
    escMesh.rotation.x = -Math.PI * 0.5;
    escMesh.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2]);
    trunk.upperTorsoHost.add(escMesh);
    escGeo.dispose();

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.016 * S], {
        role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const keyShaftGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.072 * S], [0.022 * S, 0.078 * S], [0.022 * S, 0.094 * S], [0, 0.094 * S]
    ], 12);
    const keyShaft = makeMesh('windup_key_shaft', keyShaftGeo, matBrass);
    keyShaft.rotation.x = -Math.PI * 0.5;
    keyShaft.position.set(0, 0, 0.016 * S);
    windupPivot.add(keyShaft);
    keyShaftGeo.dispose();

    const keyWingPts = [
        [-0.018 * S, -0.020 * S], [0.018 * S, -0.020 * S],
        [0.096 * S, -0.056 * S], [0.118 * S, 0], [0.096 * S, 0.056 * S],
        [0.018 * S, 0.020 * S], [-0.018 * S, 0.020 * S],
        [-0.096 * S, 0.056 * S], [-0.118 * S, 0], [-0.096 * S, -0.056 * S]
    ];
    const keyWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keyWingPts, 0.018 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), 0.14);
    const keyWing = markNamedPart(makeMesh('windup_key_bow', keyWingGeo, matBrass));
    keyWing.position.set(0, 0, -0.072 * S);
    windupPivot.add(keyWing);
    keyWingGeo.dispose();

    const keyGemGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
    const keyGem = makeMesh('windup_hub_gem', keyGemGeo, matGem, false);
    keyGem.position.set(0, 0, -0.084 * S);
    windupPivot.add(keyGem);
    keyGemGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.13 * S, 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matWood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.118 * S, 0], [0.124 * S, 0.014 * S], [0.084 * S, 0.036 * S], [0.064 * S, 0.044 * S], [0, 0.044 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('doll_neck_collar', collarGeo, matCloth));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('doll_head', makeVinylHead(L.headH, 20), matWood));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.wood, skinMat: matWood
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matWood, nose: matWoodDark }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: roleProfile.mouthStyle === 'none' ? 'sculpted_cavity' : roleProfile.mouthStyle
    });

    if (headgearStyle === 'carved_bob') {
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bowPt = evalVinylHeadPoint(L.headH, 48, 36, 0.026 * S);
        const bowKnotGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        const bowKnot = makeMesh('doll_hair_bow_knot', bowKnotGeo, matBrass, false);
        bowKnot.position.set(bowPt[0], L.headH * 0.46 + bowPt[1], bowPt[2]);
        trunk.headPivot.add(bowKnot);
        bowKnotGeo.dispose();

        for (const sideSgn of [-1, 1]) {
            const loopGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.018 * S, 0.009 * S, 2, 2.4);
            const loopMesh = makeMesh(`doll_hair_bow_${sideSgn > 0 ? 'l' : 'r'}`, loopGeo, matCloth);
            loopMesh.position.set(bowPt[0] + sideSgn * 0.028 * S, L.headH * 0.46 + bowPt[1] + 0.006 * S, bowPt[2] + 0.004 * S);
            loopMesh.rotation.set(0.15, -0.55, sideSgn * 0.24);
            trunk.headPivot.add(loopMesh);
            loopGeo.dispose();
        }
    } else if (headgearStyle === 'ribbon_bonnet') {
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bonnetGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 60, expand: 1.07, crownExpand: 1.12,
            tailLength: 0.05 * S, foldAmp: 0.006 * S, neckDrapeDrop: 0.04 * S
        });
        const bonnetMesh = markNamedPart(makeMesh('doll_ribbon_bonnet', bonnetGeo, matCloth));
        bonnetMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bonnetMesh);
        bonnetGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, -54, 24, 0.036 * S);
        const pinGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        const pinMesh = makeMesh('doll_bonnet_brooch', pinGeo, matBrass);
        pinMesh.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.13, sideExpand: 1.09, backExpand: 1.10,
            brimWidth: 0.034 * S, frontCutRatio: 0.26, sideCutRatio: 0.10, backCutRatio: -0.06
        });
        const capMesh = markNamedPart(makeMesh('doll_artisan_cap', capGeo, matCloth));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const fPt = evalVinylHeadPoint(L.headH, 68, 32, 0.032 * S);
        const featherGeo = makeFeatherGeo(0.22 * S, 0.054 * S, 0.012 * S, { side: 'l', style: 'avian_organic', droop: 0.18 });
        const featherMesh = markNamedPart(makeMesh('doll_cap_feather', featherGeo, matBrass));
        featherMesh.position.set(fPt[0], L.headH * 0.46 + fPt[1], fPt[2]);
        featherMesh.rotation.set(-0.78, -2.55, 0.35);
        trunk.headPivot.add(featherMesh);
        featherGeo.dispose();

        const capPinGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        const capPin = makeMesh('doll_cap_pin', capPinGeo, matGem, false);
        capPin.position.set(fPt[0], L.headH * 0.46 + fPt[1], fPt[2]);
        trunk.headPivot.add(capPin);
        capPinGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWood, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.08, yEndFrac: 0.72, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`doll_sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const elbowBallGeo = new THREE.SphereGeometry(0.042 * S, 12, 10);
        const elbowBall = makeMesh(`elbow_joint_ball_${side}`, elbowBallGeo, matWoodDark);
        elbowBall.position.set(0, 0, 0);
        arm.lowerAttachFrame.add(elbowBall);
        elbowBallGeo.dispose();

        const wristCuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.010 * S });
        arm.lowerAttachFrame.add(makeMesh(`doll_cuff_${side}`, wristCuffGeo, matWoodDark));
        wristCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matWood, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`doll_pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matBrass : matWoodDark);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWood, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeRingGeo = new THREE.SphereGeometry(0.050 * S, 12, 10);
        const kneeRing = makeMesh(`knee_joint_ball_${side}`, kneeRingGeo, matWoodDark);
        kneeRing.position.set(0, 0, 0);
        leg.lowerAttachFrame.add(kneeRing);
        kneeRingGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matWoodDark, sole: matLeather, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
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
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.03 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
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