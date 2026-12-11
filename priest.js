// Asset: priest | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Sanctuary Priest with layered surplice, ceremonial stole,
// skinned rear robe hem, gilded dorsal halo, reliquary strap/pouch asymmetry, and 3 headgear silhouettes.

export const meta = {
    id: 'priest',
    name: 'Sanctuary Priest',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'priest', 'cleric', 'healer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_sanctuary', options: ['ivory_sanctuary', 'azure_acolyte', 'crimson_cardinal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mitre_circlet', options: ['mitre_circlet', 'hooded_cowl', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Sanctuary', values: { colorway: 'ivory_sanctuary', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mitre_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Acolyte', values: { colorway: 'azure_acolyte', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cardinal', values: { colorway: 'crimson_cardinal', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'mitre_circlet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Vigil Keeper', values: { colorway: 'azure_acolyte', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hooded_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pilgrim Cleric', values: { colorway: 'crimson_cardinal', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['radiant_cleric_staff', 'sanctuary_prayer_tome', 'gilded_incense_censer', 'cathedral_stone_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater, registerMaterialEffect,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHoodShell, evalVinylHeadPoint, snapToSurface,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_sanctuary', 'azure_acolyte', 'crimson_cardinal'], 'ivory_sanctuary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mitre_circlet', 'hooded_cowl', 'bare_head'], 'mitre_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ivory_sanctuary: { robe: '#EFE8D8', trim: '#2E5FA8', under: '#3C3542', leather: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#4A3528', gem: '#FFB84D' },
        azure_acolyte: { robe: '#DCE7F4', trim: '#264A82', under: '#283142', leather: '#41353E', metal: '#B8C4D0', skin: '#F2C1A0', hair: '#2D3444', gem: '#00E5FF' },
        crimson_cardinal: { robe: '#B83344', trim: '#2E2530', under: '#35262E', leather: '#4C2A20', metal: '#E2B24E', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ivory_sanctuary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        pelvisD: 0.20 * S,
        rHalo: 0.19 * S,
        rMedallion: 0.044 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.56, metalness: 0.0, transparent: true, opacity: 0.45 });
    const matRobe = makeMat('mat_char_robe', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matRobeSkirt = makeMat('mat_char_skirt', 'primary_surface', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTrim = makeMat('mat_char_trim', 'cloth_accent', { color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_char_under', 'secondary_trim', { color: pal.under, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    const crestDecalMat = makeCanvasDecal('decal_sanctuary_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.62 : r * 0.24;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_sanctuary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_skirt) matByName.mat_char_skirt.color.set(p.robe);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_under) matByName.mat_char_under.color.set(p.under);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.28);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const surpliceGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.028 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('priest_surplice', surpliceGeo, matRobe)));
    surpliceGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('priest_sash', sashGeo, matTrim)));
    sashGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const angRad = sgn * 0.36;
        const pts = [];
        for (let i = 0; i <= 5; i++) {
            const u = i / 5;
            const y = L.torsoH * (0.91 - u * 0.83);
            pts.push(torsoSpec.evalOuterSurfaceAt(y, angRad, 0.008 * S));
        }
        const stoleGeo = makeTaperedTube(pts, [0.026 * S, 0.028 * S, 0.030 * S, 0.031 * S, 0.033 * S, 0.035 * S], 10, 6, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
        });
        trunk.torsoPivot.add(makeMesh(`stole_front_${side}`, stoleGeo, matTrim));
        stoleGeo.dispose();

        const hemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.06, angRad, 0.012 * S);
        const hemGeo = makeRoundedBox(0.052 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const hemMesh = makeMesh(`stole_hem_${side}`, hemGeo, matMetal);
        hemMesh.position.set(hemPos[0], hemPos[1], hemPos[2]);
        hemMesh.rotation.y = sgn * 0.30;
        trunk.torsoPivot.add(hemMesh);
        hemGeo.dispose();
    }

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const medGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rMedallion, -0.008 * S],
        [L.rMedallion * 1.04, 0.0],
        [L.rMedallion * 0.94, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('chest_medallion', medGeo, matMetal));
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('chest_crest_decal', medMesh, crestDecalMat, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.006 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.009 * S, 2, 2.4), 0.12);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeLatheProfile([
        [0, -0.008 * S], [0.017 * S, 0], [0.011 * S, 0.011 * S], [0, 0.013 * S]
    ], 8);
    buckleGemGeo.rotateX(Math.PI * 0.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, 1.35, 0.010 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.026 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('reliquary_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.028 * S);
    const pouchBodyGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_body', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchBody.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.070 * S, 0.044 * S, 0.094 * S, 0.012 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matTrim);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.018 * S, pouchPos[2]);
    pouchFlap.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const rosaryAnchor = torsoSpec.evalOuterSurfaceAt(0.07 * S, -1.22, 0.012 * S);
    const rosaryPts = [
        [rosaryAnchor[0], rosaryAnchor[1] + 0.02 * S, rosaryAnchor[2]],
        [rosaryAnchor[0] - 0.016 * S, rosaryAnchor[1] - 0.06 * S, rosaryAnchor[2] + 0.012 * S],
        [rosaryAnchor[0] - 0.022 * S, rosaryAnchor[1] - 0.14 * S, rosaryAnchor[2] + 0.018 * S]
    ];
    const rosaryCordGeo = makeTaperedTube(rosaryPts, 0.006 * S, 8, 6);
    trunk.hipsPivot.add(makeMesh('rosary_cord', rosaryCordGeo, matMetal));
    rosaryCordGeo.dispose();

    const rBead = 0.013 * S;
    for (let i = 0; i < 3; i++) {
        const u = (i + 1) / 4;
        const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
        const bead = makeMesh(`rosary_bead_${i + 1}`, beadGeo, matMetal);
        bead.position.set(
            rosaryAnchor[0] - 0.018 * S * u,
            rosaryAnchor[1] - 0.12 * S * u,
            rosaryAnchor[2] + 0.016 * S * u
        );
        trunk.hipsPivot.add(bead);
        beadGeo.dispose();
    }
    const pendantGeo = makeLatheProfile([
        [0, -0.022 * S], [0.018 * S, 0], [0.010 * S, 0.016 * S], [0, 0.020 * S]
    ], 8);
    const pendant = makeMesh('rosary_pendant', pendantGeo, matGem, false);
    pendant.position.set(rosaryAnchor[0] - 0.022 * S, rosaryAnchor[1] - 0.155 * S, rosaryAnchor[2] + 0.018 * S);
    trunk.hipsPivot.add(pendant);
    pendantGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-16, 16] }
    });
    const skirtGeo = makeSubdividedSheet(pelvisW * 1.12, 0.44 * S, 0.010 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.06 * S, slopeZ: -0.04 * S, wrapCurvX: 1.35, pleatAmp: 0.008 * S, pleatCount: 4, centered: false
    });
    const skirtRig = bindAutoSkinByAxis('robe_hem_skirt', skirtGeo, matRobeSkirt, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    if (skirtRig && skirtRig.mesh) {
        skirtRig.mesh.receiveShadow = false;
        markNamedPart(skirtRig.mesh);
    }
    skirtGeo.dispose();

    const backUpper = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.0);
    const haloCenterLocal = [0, trunk.toUpperTorsoY(L.torsoH * 0.94), backUpper[2] - 0.095 * S];
    makeStrutBetween('halo_bracket_strut', [0, trunk.toUpperTorsoY(L.torsoH * 0.72), backUpper[2] + 0.018 * S], haloCenterLocal, [0.018 * S, 0.014 * S], matMetal, {
        embed: 0.016 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });
    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, haloCenterLocal, {
        role: 'sanctuary_halo', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'z' }
    });
    const haloRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        haloRingPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloRingPts, 0.013 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 0, -1] });
    haloPivot.add(markNamedPart(makeMesh('sanctuary_halo_ring', haloRingGeo, matMetal)));
    haloRingGeo.dispose();

    const haloHubGeo = makeLatheProfile([
        [0, -0.014 * S], [0.036 * S, -0.010 * S], [0.036 * S, 0.010 * S], [0, 0.014 * S]
    ], 12);
    haloHubGeo.rotateX(Math.PI * 0.5);
    haloPivot.add(makeMesh('halo_hub', haloHubGeo, matMetal));
    haloHubGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rayPts = [
            [Math.cos(a) * (L.rHalo * 0.88), Math.sin(a) * (L.rHalo * 0.88), 0],
            [Math.cos(a) * (L.rHalo * 1.28), Math.sin(a) * (L.rHalo * 1.28), 0]
        ];
        const rayGeo = makeTaperedTube(rayPts, [0.012 * S, 0.004 * S], 4, 6);
        haloPivot.add(makeMesh(`halo_ray_${i + 1}`, rayGeo, matMetal));
        rayGeo.dispose();
    }
    const haloGemGeo = makeLatheProfile([
        [0, -0.022 * S], [0.020 * S, 0], [0.012 * S, 0.020 * S], [0, 0.024 * S]
    ], 8);
    const haloGem = makeMesh('halo_gem_top', haloGemGeo, matGem, false);
    haloGem.position.set(0, L.rHalo + 0.018 * S, 0);
    haloPivot.add(haloGem);
    haloGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.088 * S, -0.028 * S],
        [0.084 * S, 0.008 * S],
        [0.078 * S, 0.032 * S],
        [0.066 * S, 0.034 * S],
        [0, 0.028 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('priest_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarTrimGeo = makeLatheProfile([
        [0, -0.008 * S], [0.083 * S, -0.008 * S], [0.084 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const collarTrim = makeMesh('priest_collar_trim', collarTrimGeo, matMetal);
    collarTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.024 * S), 0);
    trunk.upperTorsoHost.add(collarTrim);
    collarTrimGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        blushGeo.scale(1.3, 0.72, 0.35);
        const blushMesh = makeMesh(`blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.0015 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'bare_head',
        underHelmet: headgearStyle === 'hooded_cowl'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'mitre_circlet') {
        const circletPts = [];
        for (let i = 0; i < 20; i++) {
            const az = (i / 20) * 360;
            const p = evalVinylHeadPoint(L.headH, az, 24, 0.020 * S);
            circletPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.013 * S, 24, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('priest_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const crownPts = [
            [-0.105 * S, 0], [-0.118 * S, 0.085 * S], [-0.048 * S, 0.195 * S],
            [0, 0.225 * S], [0.048 * S, 0.195 * S], [0.118 * S, 0.085 * S], [0.105 * S, 0]
        ];
        const mitreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.072 * S, 0.012 * S, { cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
        const mitreMesh = markNamedPart(makeMesh('priest_mitre_crest', mitreGeo, matRobe));
        const crownFront = evalVinylHeadPoint(L.headH, 0, 42, 0.016 * S);
        mitreMesh.position.set(0, L.headH * 0.46 + crownFront[1] - 0.012 * S, crownFront[2] - 0.025 * S);
        mitreMesh.rotation.x = -0.14;
        trunk.headPivot.add(mitreMesh);
        mitreGeo.dispose();

        const trimPts = [
            [-0.072 * S, 0.02 * S], [-0.076 * S, 0.09 * S], [0, 0.185 * S],
            [0.076 * S, 0.09 * S], [0.072 * S, 0.02 * S]
        ];
        const mitreTrimGeo = makeBeveledExtrude(trimPts, 0.018 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
        const mitreTrim = makeMesh('mitre_trim_plate', mitreTrimGeo, matTrim);
        mitreTrim.position.set(0, mitreMesh.position.y + 0.008 * S, mitreMesh.position.z + 0.038 * S);
        mitreTrim.rotation.x = -0.14;
        trunk.headPivot.add(mitreTrim);
        mitreTrimGeo.dispose();

        const mitreGemGeo = makeLatheProfile([[0, -0.010 * S], [0.019 * S, 0], [0.011 * S, 0.014 * S], [0, 0.016 * S]], 8);
        mitreGemGeo.rotateX(Math.PI * 0.5);
        const mitreGem = makeMesh('mitre_gem', mitreGemGeo, matGem, false);
        mitreGem.position.set(0, mitreMesh.position.y + 0.092 * S, mitreMesh.position.z + 0.048 * S);
        trunk.headPivot.add(mitreGem);
        mitreGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const p0 = evalVinylHeadPoint(L.headH, 180 + sgn * 16, 18, 0.022 * S);
            const lappetPts = [
                [p0[0], p0[1] + L.headH * 0.46, p0[2]],
                [p0[0] + sgn * 0.016 * S, p0[1] + L.headH * 0.46 - 0.11 * S, p0[2] - 0.026 * S],
                [p0[0] + sgn * 0.028 * S, p0[1] + L.headH * 0.46 - 0.22 * S, p0[2] - 0.044 * S]
            ];
            const lapGeo = makeTaperedTube(lappetPts, [0.018 * S, 0.020 * S, 0.024 * S], 8, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, -1] });
            trunk.headPivot.add(makeMesh(`mitre_lappet_${sgn > 0 ? 'l' : 'r'}`, lapGeo, matTrim));
            lapGeo.dispose();
        }
    } else if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, tailLength: 0.16 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('priest_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const rimPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const ang = (u - 0.5) * 1.95;
            const p = evalVinylHeadPoint(L.headH, ang * 56, 36 - Math.abs(ang) * 32, 0.052 * S);
            rimPts.push([p[0], p[1] + L.headH * 0.46, p[2] + 0.014 * S]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 14, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        trunk.headPivot.add(makeMesh('hood_gold_trim', rimGeo, matMetal));
        rimGeo.dispose();
    } else {
        const clipPos = evalVinylHeadPoint(L.headH, 52, 24, 0.026 * S);
        const clipGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.036 * S, 0.007 * S, 2, 2.4);
        const clipMesh = makeMesh('hair_temple_clasp', clipGeo, matMetal);
        clipMesh.position.set(clipPos[0], clipPos[1] + L.headH * 0.46, clipPos[2]);
        clipMesh.rotation.set(0.15, 0.45, -0.25);
        trunk.headPivot.add(clipMesh);
        clipGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.024 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`robe_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        const bandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.96, clearance: 0.020 * S, flareTop: 0.016 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_gold_band_${side}`, bandGeo, matMetal));
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`mantle_pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeCurvedPatch(pW * 0.82, 0.095 * S, 0.016 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.10 * S), { oval: 0.72 });
            const pRim = makeMesh(`mantle_filigree_${side}`, pRimGeo, matMetal);
            pRim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pRim.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier === 3) {
                const pGemGeo = makeLatheProfile([[0, -0.008 * S], [0.015 * S, 0], [0.009 * S, 0.012 * S], [0, 0.014 * S]], 8);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.44), 0.048 * S, 0);
                pGem.rotation.z = -sgn * 0.40;
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-32, 32], y: [-15, 15], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.036 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.torsoH + 0.04 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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