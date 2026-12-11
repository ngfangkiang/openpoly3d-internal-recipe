// Asset: dwarf_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stocky dwarven shadow rogue with hooded cowl, braided beard, asymmetric bandolier, and twin lumbar dagger sheaths.
// Hybrid biped_humanoid rig (lite_11 / standard_15 ready) with articulated pauldrons, skinned scarf, and 6-channel facial morphs.

export const meta = {
    id: 'dwarf_assassin',
    name: 'Dwarf Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'assassin', 'rogue', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_clan', options: ['shadow_clan', 'iron_guild', 'ember_blade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.06, max: 1.30, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cowl', options: ['cowl', 'masked_cowl', 'uncovered'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Clan', values: { colorway: 'shadow_clan', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Delver', values: { colorway: 'iron_guild', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'uncovered', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ember Executioner', values: { colorway: 'ember_blade', accentColor: '', buildWidth: 1.30, pauldronsTier: 3, headgearStyle: 'masked_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ambush', values: { colorway: 'shadow_clan', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'masked_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Guild Scout', values: { colorway: 'iron_guild', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 1, headgearStyle: 'cowl', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarven_twin_dagger', 'throwing_knife_bandolier', 'alchemical_smoke_bomb', 'dwarven_forge_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_clan', 'iron_guild', 'ember_blade'], 'shadow_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.30, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cowl', 'masked_cowl', 'uncovered'], 'cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_clan: { tunic: '#2E3440', scarf: '#4B283A', leather: '#4A3324', steel: '#525B68', brass: '#D4A24C', skin: '#F0BEA0', hair: '#8A3B22', gem: '#38E08C' },
        iron_guild: { tunic: '#34414E', scarf: '#2B5B6C', leather: '#5A3D28', steel: '#7D8A99', brass: '#C99A45', skin: '#F2C4A6', hair: '#4A4E58', gem: '#00E5FF' },
        ember_blade: { tunic: '#382B2D', scarf: '#8F2D38', leather: '#3F281C', steel: '#464B54', brass: '#E0A842', skin: '#EAB696', hair: '#3B251E', gem: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_clan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * 0.46 * S,
        torsoH: 0.42 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.56 * S,
        torsoLocalY: 0.075 * S,
        chestLocalY: 0.17 * S,
        neckLocalY: 0.43 * S,
        shoulderLocalY: 0.355 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.20 * S,
        lowerArmLen: 0.19 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.255 * S,
        lowerLegLen: 0.255 * S,
        soleH: 0.046 * S,
        rNeck: 0.060 * S,
        rEye: 0.062 * 0.42 * S,
        rVial: 0.022 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_char_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_char_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'stone_mineral', { color: '#262A32', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalClanCrest = makeCanvasDecal('decal_dwarf_clan_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252A33';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.54);
        ctx.lineTo(cx + rad * 0.36, cy);
        ctx.lineTo(cx, cy + rad * 0.54);
        ctx.lineTo(cx - rad * 0.36, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_scarf) matByName.mat_char_scarf.color.set(p.scarf);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.22);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.91, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matSteel));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const medalGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]], 16);
    const medalMesh = makeMesh('belt_clan_medallion', medalGeo, matSteel);
    medalMesh.rotation.x = Math.PI * 0.5;
    medalMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(medalMesh);
    medalGeo.dispose();
    mountSurfaceDecal('decal_belt_crest', medalMesh, decalClanCrest, [0.044 * S, 0.044 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.62, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.22, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.014 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.24;
        const yK = L.torsoH * (0.76 - t * 0.44);
        const azK = 0.44 - t * 0.96;
        const kp = torsoSpec.evalOuterSurfaceAt(yK, azK, 0.024 * S);
        const hiltGeo = makeRoundedBox(0.016 * S, 0.056 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const hilt = makeMesh(`bandolier_knife_hilt_${i + 1}`, hiltGeo, matSteel);
        hilt.position.set(kp[0], kp[1], kp[2]);
        hilt.rotation.set(0.18, azK * 0.65, -0.58);
        trunk.torsoPivot.add(hilt);
        hiltGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.010 * S, 0.0035 * S, 6, 10);
        const ring = makeMesh(`bandolier_knife_ring_${i + 1}`, ringGeo, matBrass, false);
        ring.position.set(kp[0] + 0.016 * S, kp[1] + 0.026 * S, kp[2] + 0.005 * S);
        ring.rotation.set(0.18, azK * 0.65, -0.58);
        trunk.torsoPivot.add(ring);
        ringGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.064 * S, 0.036 * S, 0.078 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap_l', pouchFlapGeo, matScarf);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.022 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.032 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.35, 0.018 * S);
    const vialGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.85, 0], [L.rVial, 0.022 * S], [L.rVial * 0.92, 0.052 * S],
        [L.rVial * 0.45, 0.068 * S], [L.rVial * 0.45, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const vialMesh = makeMesh('poison_vial_r', vialGeo, matGem);
    vialMesh.position.set(vialPos[0], vialPos[1] - 0.036 * S, vialPos[2]);
    vialMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const vialCapGeo = makeLatheProfile([[0, 0], [L.rVial * 0.56, 0], [L.rVial * 0.52, 0.018 * S], [0, 0.018 * S]], 10);
    const vialCap = makeMesh('poison_vial_cap_r', vialCapGeo, matBrass, false);
    vialCap.position.set(vialPos[0] - 0.011 * S, vialPos[1] + 0.044 * S, vialPos[2]);
    vialCap.rotation.z = 0.14;
    trunk.torsoPivot.add(vialCap);
    vialCapGeo.dispose();

    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI, 0.016 * S);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const zOff = idx === 0 ? 0 : -0.014 * S;
        const sheathGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.020 * S, 0.007 * S, 2, 2.3);
        const sheath = makeMesh(`lumbar_sheath_${tag}`, sheathGeo, matLeather);
        sheath.position.set(sgn * 0.035 * S, backBeltPos[1] + 0.01 * S, backBeltPos[2] - 0.012 * S + zOff);
        sheath.rotation.set(0, 0, sgn * 0.34);
        trunk.torsoPivot.add(sheath);
        sheathGeo.dispose();

        const collarGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.026 * S, 0.005 * S, 2, 2.4);
        const collar = makeMesh(`lumbar_sheath_collar_${tag}`, collarGeo, matBrass, false);
        collar.position.set(sgn * 0.135 * S, backBeltPos[1] + 0.045 * S, backBeltPos[2] - 0.012 * S + zOff);
        collar.rotation.set(0, 0, sgn * 0.34);
        trunk.torsoPivot.add(collar);
        collarGeo.dispose();

        const dHiltGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const dHilt = makeMesh(`lumbar_dagger_hilt_${tag}`, dHiltGeo, matSteel);
        dHilt.position.set(sgn * 0.188 * S, backBeltPos[1] + 0.064 * S, backBeltPos[2] - 0.012 * S + zOff);
        dHilt.rotation.set(0, 0, sgn * 0.34);
        trunk.torsoPivot.add(dHilt);
        dHiltGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.38, 0], [L.rNeck * 1.46, 0.018 * S], [L.rNeck * 1.24, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_gorget_collar', gorgetGeo, matSteel);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const bPt0 = evalVinylHeadPoint(L.headH, sgn * 11, 8, 0.008 * S);
        const bPt1 = evalVinylHeadPoint(L.headH, sgn * 23, 12, 0.010 * S);
        const bPt2 = evalVinylHeadPoint(L.headH, sgn * 35, 9, 0.006 * S);
        const browGeo = makeTaperedTube([
            [bPt0[0], bPt0[1] + L.headCenterY, bPt0[2]],
            [bPt1[0], bPt1[1] + L.headCenterY, bPt1[2]],
            [bPt2[0], bPt2[1] + L.headCenterY, bPt2[2]]
        ], [0.015 * S, 0.018 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`dwarf_brow_${tag}`, browGeo, matHair));
        browGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.012 * S);
    const beardGeo = makeSmoothBlob(0.115 * S, { wSeg: 14, hSeg: 12, amp: 0.08, freq: 2.8, scaleX: 1.18, scaleY: 1.05, scaleZ: 0.88, seed: 42 });
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matHair));
    beardMain.position.set(0, chinPt[1] + L.headCenterY - 0.032 * S, chinPt[2] + 0.018 * S);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const extraBeardMeshes = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const m0 = evalVinylHeadPoint(L.headH, sgn * 5, -24, 0.014 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 24, -27, 0.022 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 44, -36, 0.018 * S);
        const mustGeo = makeTaperedTube([
            [m0[0], m0[1] + L.headCenterY, m0[2]],
            [m1[0], m1[1] + L.headCenterY, m1[2]],
            [m2[0], m2[1] + L.headCenterY, m2[2]]
        ], [0.018 * S, 0.026 * S, 0.012 * S], 10, 8);
        const mustMesh = makeMesh(`dwarf_mustache_${tag}`, mustGeo, matHair);
        trunk.headPivot.add(mustMesh);
        extraBeardMeshes.push({ mesh: mustMesh, partRole: 'beard' });
        mustGeo.dispose();

        const brTop = [sgn * 0.052 * S, chinPt[1] + L.headCenterY - 0.068 * S, chinPt[2] + 0.036 * S];
        const brMid = [sgn * 0.064 * S, chinPt[1] + L.headCenterY - 0.145 * S, chinPt[2] + 0.052 * S];
        const brBot = [sgn * 0.056 * S, chinPt[1] + L.headCenterY - 0.215 * S, chinPt[2] + 0.044 * S];
        const braidGeo = makeTaperedTube([brTop, brMid, brBot], [0.028 * S, 0.024 * S, 0.012 * S], 10, 8);
        const braidMesh = makeMesh(`dwarf_beard_braid_${tag}`, braidGeo, matHair);
        trunk.headPivot.add(braidMesh);
        braidGeo.dispose();

        const claspGeo = makeLatheProfile([
            [0, 0], [0.027 * S, 0], [0.030 * S, 0.014 * S], [0.027 * S, 0.028 * S], [0, 0.028 * S]
        ], 10);
        const claspMesh = makeMesh(`dwarf_braid_clasp_${tag}`, claspGeo, matBrass, false);
        claspMesh.position.set(brMid[0], brMid[1] - 0.025 * S, brMid[2]);
        trunk.headPivot.add(claspMesh);
        claspGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: headgearStyle === 'masked_cowl' ? 'none' : 'stoic_line',
        extraFeatureMeshes: extraBeardMeshes
    });

    if (headgearStyle === 'uncovered') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        underHair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 54,
            browPeak: 0.034 * S,
            browOverhang: 0.026 * S,
            tailLength: 0.16 * S,
            neckDrapeDrop: 0.055 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_cowl_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const browPin = makeMesh('cowl_brow_clasp', browPinGeo, matBrass, false);
        const bp = evalVinylHeadPoint(L.headH, 0, 38, 0.042 * S);
        browPin.position.set(0, bp[1] + L.headCenterY, bp[2]);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();

        if (headgearStyle === 'masked_cowl') {
            const maskGeo = makeCurvedPatch(0.24 * S, 0.115 * S, 0.016 * S, 2.4 / Math.max(0.08, 0.24 * S), 0.7 / Math.max(0.05, 0.115 * S), { oval: 0.45 });
            const maskMesh = markNamedPart(makeMesh('assassin_face_mask', maskGeo, matScarf));
            const mp = evalVinylHeadPoint(L.headH, 0, -18, 0.016 * S);
            maskMesh.position.set(0, mp[1] + L.headCenterY, mp[2]);
            trunk.headPivot.add(maskMesh);
            maskGeo.dispose();

            for (const sgn of [-1, 1]) {
                const studGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
                const stud = makeMesh(`mask_vent_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBrass, false);
                const sp = evalVinylHeadPoint(L.headH, sgn * 18, -20, 0.025 * S);
                stud.rotation.x = Math.PI * 0.5;
                stud.position.set(sp[0], sp[1] + L.headCenterY, sp[2]);
                trunk.headPivot.add(stud);
                studGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.14, yEndFrac: 0.30, clearance: 0.022 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, trimGeo, matBrass, false));
        trimGeo.dispose();

        const housingGeo = makeRoundedBox(0.020 * S, 0.115 * S, 0.032 * S, 0.005 * S, 2, 2.3);
        const housing = makeMesh(`wrist_blade_housing_${side}`, housingGeo, matSteel);
        housing.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.50, 0.006 * S);
        arm.lowerAttachFrame.add(housing);
        housingGeo.dispose();

        if (side === 'r') {
            const bladeTipGeo = makeRoundedBox(0.008 * S, 0.055 * S, 0.018 * S, 0.002 * S, 2, 2.0, 0.45);
            const bladeTip = makeMesh('wrist_blade_tip_r', bladeTipGeo, matGem, false);
            bladeTip.position.set(-0.062 * S, -L.lowerArmLen * 0.88, 0.006 * S);
            arm.lowerAttachFrame.add(bladeTip);
            bladeTipGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const ridgeGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.115 * S, 0.006 * S, 2, 2.4);
                const ridge = makeMesh(`pauldron_ridge_${side}`, ridgeGeo, matBrass, false);
                ridge.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
                ridge.rotation.z = -sgn * 0.40;
                pPivot.add(ridge);
                ridgeGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        const relaxedUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-24, 24] }
        };
        registerJoint(leg.upperBone, relaxedUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.076 * S, 0.018 * S, 2.2 / Math.max(0.05, 0.088 * S), 1.2 / Math.max(0.05, 0.076 * S), { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matSteel);
        kneeMesh.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.56, clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighBandGeo, matLeather));
            thighBandGeo.dispose();

            const holsterGeo = makeRoundedBox(0.024 * S, 0.105 * S, 0.036 * S, 0.006 * S, 2, 2.3);
            const holster = makeMesh('thigh_dagger_sheath_r', holsterGeo, matLeather);
            holster.position.set(-0.078 * S, -L.upperLegLen * 0.46, 0.014 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S, side: 'l', tasselMat: matBrass, hasFrontDrape: false, tailLen: 0.42 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperBone, [-0.084 * S, -L.upperLegLen * 0.46, 0.016 * S], [0, 0, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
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