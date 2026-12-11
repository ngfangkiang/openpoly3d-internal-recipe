// Asset: forest_ranger_scout | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Forest Ranger Scout with skinned leaf-cloak mantle, pointed ranger hood / leaf circlet,
// asymmetric diagonal bandolier, and left-shoulder gnarled wood Falcon Perch + reinforced falconer's gauntlet.

export const meta = {
    id: 'forest_ranger_scout',
    name: 'Forest Ranger Scout with Leaf-Cloak & Falcon Perch',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ranger', 'scout', 'forest', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_canopy', options: ['emerald_canopy', 'autumn_briar', 'moonlit_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ranger_hood', options: ['ranger_hood', 'leaf_circlet', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Scout', values: { colorway: 'emerald_canopy', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Tracker', values: { colorway: 'emerald_canopy', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Briar Warden', values: { colorway: 'autumn_briar', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'ranger_hood', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Watch', values: { colorway: 'moonlit_pine', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'leaf_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Falconer', values: { colorway: 'autumn_briar', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'leaf_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hunting_falcon_companion', 'elven_recurve_longbow', 'leaf_fletched_quiver', 'forest_watchtower_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_canopy', 'autumn_briar', 'moonlit_pine'], 'emerald_canopy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['ranger_hood', 'leaf_circlet', 'none'], 'ranger_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_canopy: {
            cloak: '#3B8C5A', under: '#2E6F40', leafLight: '#56A846', leather: '#5A3A22',
            bark: '#9C6B3F', brass: '#D4A24C', skin: '#F4C6A8', blush: '#FF8A80',
            hair: '#3B2820', sole: '#2E2A28', gem: '#56E37A'
        },
        autumn_briar: {
            cloak: '#B85D3B', under: '#783B26', leafLight: '#D98841', leather: '#4D311E',
            bark: '#8C5E38', brass: '#E2B454', skin: '#F2C1A0', blush: '#FF8A80',
            hair: '#2E2628', sole: '#2B2624', gem: '#FF9E2C'
        },
        moonlit_pine: {
            cloak: '#2A4F5C', under: '#1E3642', leafLight: '#3F7D7A', leather: '#333642',
            bark: '#665A4E', brass: '#A9B8C8', skin: '#EBC2A8', blush: '#E88888',
            hair: '#242936', sole: '#222630', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_canopy;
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
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rMedallion: 0.032 * S,
        rPerch: 0.017 * S
    });

    const matSkin = makeMat('mat_ranger_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_ranger_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matCloak = makeMat('mat_ranger_cloak', 'cloth_accent', { color: pal.cloak, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_ranger_under', 'cloth_accent', { color: pal.under, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeafLight = makeMat('mat_ranger_leaf', 'cloth_accent', { color: pal.leafLight, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ranger_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBark = makeMat('mat_ranger_bark', 'wood_natural', { color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark' });
    const matBrass = makeMat('mat_ranger_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_ranger_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_ranger_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_ranger_vial_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.52, depthWrite: false });
    const matGem = makeMat('mat_ranger_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ranger_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B3A2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.leafLight;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.quadraticCurveTo(cx + r * 0.50, cy - r * 0.05, cx, cy + r * 0.56);
        ctx.quadraticCurveTo(cx - r * 0.50, cy - r * 0.05, cx, cy - r * 0.62);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.48);
        ctx.lineTo(cx, cy + r * 0.50);
        ctx.moveTo(cx, cy - r * 0.10);
        ctx.lineTo(cx + r * 0.22, cy - r * 0.24);
        ctx.moveTo(cx, cy + r * 0.12);
        ctx.lineTo(cx - r * 0.22, cy - r * 0.02);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_canopy;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ranger_cloak) matByName.mat_ranger_cloak.color.set(p.cloak);
        if (matByName.mat_ranger_under) matByName.mat_ranger_under.color.set(p.under);
        if (matByName.mat_ranger_leaf) matByName.mat_ranger_leaf.color.set(p.leafLight);
        if (matByName.mat_ranger_leather) matByName.mat_ranger_leather.color.set(p.leather);
        if (matByName.mat_ranger_bark) matByName.mat_ranger_bark.color.set(p.bark);
        if (matByName.mat_ranger_brass) matByName.mat_ranger_brass.color.set(p.brass);
        if (matByName.mat_ranger_hair) matByName.mat_ranger_hair.color.set(p.hair);
        if (matByName.mat_ranger_gem) {
            matByName.mat_ranger_gem.color.set(g);
            setDayEmissive(matByName.mat_ranger_gem, g, 0.22);
            setNightEmissive(matByName.mat_ranger_gem, g, 1.35);
        }
    });

    const makeLeafPlateGeo = (len, width, thick) => {
        const pts = [
            [0, 0],
            [width * 0.46, len * 0.24],
            [width * 0.50, len * 0.54],
            [width * 0.26, len * 0.82],
            [0, len],
            [-width * 0.26, len * 0.82],
            [-width * 0.50, len * 0.54],
            [-width * 0.46, len * 0.24]
        ];
        return makeBeveledExtrude(pts, thick, Math.min(thick * 0.35, 0.004 * S), { axis: 'z', bevelSegments: 2, cornerRadius: width * 0.08 });
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('ranger_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 14, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ranger_tunic', tunicGeo, matCloak)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const vestMesh = markNamedPart(makeMesh('ranger_leather_vest', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ranger_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric diagonal leather bandolier (left shoulder to right hip)
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.89, 0.04 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.020 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('ranger_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    // Round brass-rimmed ranger crest medallion on right chest (unobstructed by bandolier)
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, -0.34, 0.008 * S);
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.008 * S], [L.rMedallion * 1.04, 0],
        [L.rMedallion * 0.96, 0.008 * S], [0, 0.008 * S]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medallion = makeMesh('ranger_chest_medallion', medGeo, matBrass, false);
    medallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    medallion.rotation.y = -0.34;
    trunk.upperTorsoHost.add(medallion);
    medGeo.dispose();
    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('ranger_crest_badge', medallion, matCrestDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric hip gear: leather pouch on right hip (-X), glowing herb vial on left hip (+X)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.44, 0.020 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_scout_pouch', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = 0.08;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.062 * S, 0.032 * S, 0.072 * S, 0.009 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap', pouchFlapGeo, matBark, false);
    pouchFlap.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.022 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI * 0.42, 0.018 * S);
    const vialCoreGeo = makeLatheProfile([
        [0, -0.026 * S], [0.016 * S, -0.024 * S], [0.019 * S, -0.006 * S],
        [0.013 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const vialCore = makeMesh('herb_vial_liquid', vialCoreGeo, matGem, false);
    vialCore.position.set(vialPos[0], vialPos[1], vialPos[2]);
    trunk.torsoPivot.add(vialCore);
    vialCoreGeo.dispose();

    const vialGlassGeo = makeLatheProfile([
        [0, -0.030 * S], [0.020 * S, -0.026 * S], [0.023 * S, -0.005 * S],
        [0.014 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const vialGlass = makeMesh('herb_vial_glass', vialGlassGeo, matGlass, false);
    vialGlass.position.set(vialPos[0], vialPos[1], vialPos[2]);
    trunk.torsoPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCorkGeo = new THREE.CylinderGeometry(0.011 * S, 0.010 * S, 0.014 * S, 8);
    const vialCork = makeMesh('herb_vial_cork', vialCorkGeo, matBark, false);
    vialCork.position.set(vialPos[0], vialPos[1] + 0.030 * S, vialPos[2]);
    trunk.torsoPivot.add(vialCork);
    vialCorkGeo.dispose();

    // Neck & collar bridge
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.095 * S, 0.006 * S], [0.092 * S, 0.032 * S],
        [0.072 * S, 0.044 * S], [0.058 * S, 0.038 * S], [0.060 * S, 0]
    ], 16);
    const collarRing = makeMesh('ranger_neck_collar', collarGeo, matUnder);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    // Head, Eyes, Blush, Facial Morphs & Hair
    const headMesh = markNamedPart(makeMesh('ranger_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.010 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'ranger_hood',
        underHelmet: headgearStyle === 'ranger_hood'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear: Pointed Ranger Hood or Leaf Circlet
    if (headgearStyle === 'ranger_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'ranger_pointed', expand: 1.13, crownExpand: 1.15, backExpand: 1.18,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 34, tailLength: 0.19 * S, tailDroop: 0.07 * S,
            foldAmp: 0.007 * S, foldFreq: 5
        });
        const hoodMesh = markNamedPart(makeMesh('ranger_pointed_hood', hoodGeo, matCloak));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        // Asymmetric leaf-pin cluster on left brow of hood
        const pinBase = evalVinylHeadPoint(L.headH, 34, 40, 0.036 * S);
        const leafPinGeo = makeLeafPlateGeo(0.075 * S, 0.036 * S, 0.009 * S);
        for (let i = 0; i < 2; i++) {
            const sprig = makeMesh(`hood_leaf_sprig_${i}`, leafPinGeo, i === 0 ? matLeafLight : matUnder, false);
            sprig.position.set(pinBase[0], L.headH * 0.46 + pinBase[1], pinBase[2]);
            sprig.rotation.set(-0.42 + i * 0.14, 0.55 + i * 0.28, -0.55 - i * 0.32);
            trunk.headPivot.add(sprig);
        }
        leafPinGeo.dispose();

        const claspPin = makeMesh('hood_brass_pin', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.009 * S, 10), matBrass, false);
        claspPin.position.set(pinBase[0], L.headH * 0.46 + pinBase[1], pinBase[2] + 0.006 * S);
        claspPin.rotation.x = Math.PI * 0.5;
        trunk.headPivot.add(claspPin);
    } else if (headgearStyle === 'leaf_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 30, 0.022 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.011 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('ranger_branch_circlet', bandGeo, matBark)));
        bandGeo.dispose();

        const crownLeafGeo = makeLeafPlateGeo(0.072 * S, 0.034 * S, 0.008 * S);
        for (const azDeg of [-46, -22, 0, 22, 46]) {
            const p = evalVinylHeadPoint(L.headH, azDeg, 32, 0.025 * S);
            const lf = makeMesh(`circlet_leaf_${azDeg < 0 ? 'r' : 'l'}_${Math.abs(azDeg)}`, crownLeafGeo, Math.abs(azDeg) === 22 ? matLeafLight : matCloak, false);
            lf.position.set(p[0], L.headH * 0.46 + p[1], p[2]);
            lf.rotation.set(-0.22, (azDeg * Math.PI) / 180, -azDeg * 0.008);
            trunk.headPivot.add(lf);
        }
        crownLeafGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 32, 0.032 * S);
        const browGemGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.3);
        const browGem = makeMesh('circlet_rune_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    }

    // Skinned Leaf-Cloak (built AFTER tunic/vest/belt shells) + Layered Foliage Shoulder Mantle
    const capeRes = buildHumanoidCape(torsoSpec, trunk, matCloak, {
        scale: S, style: 'full_cape', length: 0.66 * S, topWidth: L.torsoW * 1.06,
        bottomWidthRatio: 1.48, flareZ: -0.11 * S, pleatAmp: 0.016 * S, pleatCount: 5,
        claspMat: matBrass, shoulderStrap: true
    });

    // Sculpted layered leaf-mantle fanning across upper back & shoulders
    const mantleLeafGeo = makeLeafPlateGeo(0.145 * S, 0.088 * S, 0.012 * S);
    const mantleAngles = [-1.18, -0.74, -0.32, 0.32, 0.74, 1.18];
    for (let i = 0; i < mantleAngles.length; i++) {
        const ang = mantleAngles[i];
        const backAng = Math.PI + ang;
        const stepOut = 0.024 * S + (i % 2) * 0.010 * S;
        const mp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.87, backAng, stepOut);
        const leafMat = i % 2 === 0 ? matLeafLight : matCloak;
        const leafMesh = makeMesh(`cloak_mantle_leaf_${i}`, mantleLeafGeo, leafMat);
        leafMesh.position.set(mp[0], trunk.toUpperTorsoY(mp[1]), mp[2]);
        leafMesh.rotation.set(Math.PI + 0.38 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.10);
        trunk.upperTorsoHost.add(leafMesh);
    }
    mantleLeafGeo.dispose();

    // Swaying lower leaf-hem overlays mounted on cape_1_bone
    if (capeRes && capeRes.bones && capeRes.bones.length >= 2) {
        const hemLeafGeo = makeLeafPlateGeo(0.13 * S, 0.072 * S, 0.010 * S);
        for (const xOff of [-0.085 * S, 0, 0.085 * S]) {
            const hLeaf = makeMesh(`cape_sway_leaf_${xOff === 0 ? 'c' : xOff > 0 ? 'l' : 'r'}`, hemLeafGeo, xOff === 0 ? matLeafLight : matUnder, false);
            hLeaf.position.set(xOff, -0.04 * S, -0.022 * S - (xOff === 0 ? 0.008 * S : 0));
            hLeaf.rotation.set(Math.PI + 0.14, xOff * 1.1, 0);
            capeRes.bones[1].add(hLeaf);
        }
        hemLeafGeo.dispose();
    }

    // Arms, Falconer's Gauntlet (Left), Mitten Hands & Asymmetric Falcon Perch / Leaf Pauldrons
    let perchSocketHost = trunk.upperTorsoHost;
    let perchSocketPos = [L.shoulderHalfW + 0.03 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUnder, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Left arm gets thicker falconer's gauntlet cuff; right arm gets sleek archer bracer
        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: (side === 'l' ? 0.018 : 0.014) * S,
            flareTop: (side === 'l' ? 0.016 : 0.010) * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(side === 'l' ? 'falconer_gauntlet_l' : 'archer_bracer_r', cuffGeo, matLeather)));
        cuffGeo.dispose();

        if (side === 'l') {
            // Forearm bark perch ridge + brass lashing bands on left falconer's gauntlet
            const armRidgeGeo = makeRoundedBox(0.026 * S, L.lowerArmLen * 0.62, 0.038 * S, 0.008 * S, 2, 2.3);
            const armRidge = makeMesh('falconer_forearm_ridge', armRidgeGeo, matBark);
            armRidge.position.set(0.052 * S, -L.lowerArmLen * 0.44, 0.006 * S);
            arm.lowerAttachFrame.add(armRidge);
            armRidgeGeo.dispose();

            for (const yFrac of [-0.26, -0.62]) {
                const strapRing = makeMesh(`gauntlet_brass_ring_${yFrac < -0.4 ? 'bot' : 'top'}`, new THREE.TorusGeometry(0.058 * S, 0.006 * S, 6, 14), matBrass, false);
                strapRing.rotation.x = Math.PI * 0.5;
                strapRing.position.set(0, L.lowerArmLen * yFrac, 0);
                arm.lowerAttachFrame.add(strapRing);
            }
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, side === 'l' ? matLeather : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Asymmetric Shoulder Gear: Left = Falcon Perch Saddle + Gnarled Oak Perch Bar; Right = Layered Leaf-Guard Pauldron
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 38] } : { z: [-38, 10] }
            });

            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.10);
            const pMesh = markNamedPart(makeMesh(side === 'l' ? 'falcon_perch_saddle_l' : 'leaf_pauldron_r', pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                // Sculpted gnarled oak Falcon Perch bar mounted across left shoulder saddle
                const perchPts = [
                    [0.018 * S, 0.062 * S, -0.072 * S],
                    [0.044 * S, 0.070 * S, -0.022 * S],
                    [0.052 * S, 0.072 * S, 0.028 * S],
                    [0.036 * S, 0.066 * S, 0.078 * S]
                ];
                const perchRadii = [L.rPerch * 0.78, L.rPerch * 1.12, L.rPerch * 1.06, L.rPerch * 0.74];
                const perchBarGeo = makeTaperedTube(perchPts, perchRadii, 16, 10, { capEnds: true });
                pPivot.add(markNamedPart(makeMesh('falcon_perch_branch', perchBarGeo, matBark)));
                perchBarGeo.dispose();

                // Twin brass mounting brackets anchoring perch branch into saddle
                for (const zBr of [-0.038 * S, 0.038 * S]) {
                    const brk = makeMesh(`perch_bracket_${zBr > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.009 * S, 0.012 * S, 0.048 * S, 8), matBrass, false);
                    brk.position.set(0.044 * S, 0.042 * S, zBr);
                    brk.rotation.z = -0.18;
                    pPivot.add(brk);
                }

                // Leather talon-grip wrap at center of perch + tiny hanging brass falcon bell
                const gripWrap = makeMesh('perch_leather_wrap', new THREE.CylinderGeometry(L.rPerch * 1.24, L.rPerch * 1.24, 0.056 * S, 10), matLeather, false);
                gripWrap.rotation.x = Math.PI * 0.5;
                gripWrap.position.set(0.049 * S, 0.071 * S, 0.004 * S);
                pPivot.add(gripWrap);

                const bellMesh = makeMesh('falcon_perch_bell', new THREE.SphereGeometry(0.013 * S, 10, 8), matBrass, false);
                bellMesh.position.set(0.042 * S, 0.046 * S, 0.076 * S);
                pPivot.add(bellMesh);

                if (pauldronsTier >= 3) {
                    const guardLeafGeo = makeLeafPlateGeo(0.11 * S, 0.064 * S, 0.011 * S);
                    const guardLeaf = makeMesh('perch_outer_leaf_guard', guardLeafGeo, matLeafLight);
                    guardLeaf.position.set(0.078 * S, 0.034 * S, 0);
                    guardLeaf.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.5 + 0.35);
                    pPivot.add(guardLeaf);
                    guardLeafGeo.dispose();
                }

                perchSocketHost = pPivot;
                perchSocketPos = [0.049 * S, 0.094 * S, 0.004 * S];
            } else {
                // Right shoulder layered leaf-scale armor
                const rLeafGeo = makeLeafPlateGeo(0.125 * S, 0.074 * S, 0.012 * S);
                const rLeafTop = makeMesh('pauldron_leaf_tier1', rLeafGeo, matLeafLight);
                rLeafTop.position.set(-0.048 * S, 0.034 * S, 0);
                rLeafTop.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5 - 0.38);
                pPivot.add(rLeafTop);
                if (pauldronsTier >= 3) {
                    const rLeafSub = makeMesh('pauldron_leaf_tier2', rLeafGeo, matCloak);
                    rLeafSub.position.set(-0.076 * S, 0.008 * S, 0.008 * S);
                    rLeafSub.rotation.set(Math.PI * 0.5, 0.12, Math.PI * 0.5 - 0.58);
                    pPivot.add(rLeafSub);

                    const rCrest = makeMesh('pauldron_brass_crest', new THREE.CylinderGeometry(0.012 * S, 0.016 * S, 0.014 * S, 8), matBrass, false);
                    rCrest.position.set(-0.042 * S, 0.046 * S, 0);
                    rCrest.rotation.z = 0.42;
                    pPivot.add(rCrest);
                }
                rLeafGeo.dispose();
            }
        } else if (side === 'l') {
            // Compact tier-1 shoulder perch pad embedded on left shoulder
            const compactPerchGeo = makeRoundedBox(0.078 * S, 0.026 * S, 0.115 * S, 0.009 * S, 2, 2.4);
            const compactPerch = markNamedPart(makeMesh('compact_falcon_perch_pad', compactPerchGeo, matBark));
            compactPerch.position.set(L.shoulderHalfW - 0.004 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.056 * S), 0);
            compactPerch.rotation.z = -0.18;
            trunk.upperTorsoHost.add(compactPerch);
            compactPerchGeo.dispose();
            perchSocketHost = trunk.upperTorsoHost;
            perchSocketPos = [L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY + 0.074 * S), 0];
        }
    }

    // Legs, Leaf Knee Guards & Stylized Ranger Boots (relaxed agile limits)
    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 38] : [-38, 14] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeLeafPlateGeo(0.072 * S, 0.056 * S, 0.014 * S);
        const kneePad = makeMesh(`knee_leaf_guard_${side}`, kneeGeo, matBark, false);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        kneePad.rotation.x = -0.14;
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard Mandatory Sockets + Role-Specific Ranger Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('familiar_perch', perchSocketHost, perchSocketPos, [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.56], [0, Math.PI, 0.28], {
        accepts: ['ammo_quiver']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperBone, [-0.068 * S, -L.upperLegLen * 0.42, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_ranger_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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