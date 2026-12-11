// Asset: dwarf_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf King — Vinyl Toy Royal Sovereign with Braided Beard, Forged Cuirass, Crown/War-Helm & Skinned Cape

export const meta = {
    id: 'dwarf_king',
    name: 'Dwarf King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'king', 'veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_gold', options: ['iron_gold', 'obsidian_ember', 'frost_thane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.34, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'war_helm', 'bare_brow'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Sovereign', values: { colorway: 'iron_gold', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'royal_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forge Thane', values: { colorway: 'iron_gold', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'bare_brow', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Mountain Warlord', values: { colorway: 'obsidian_ember', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runeforged Night', values: { colorway: 'frost_thane', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'royal_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Vanguard', values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarven_runic_warhammer', 'dwarven_tower_shield', 'mountain_king_throne', 'forge_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, makeSkinnedLimb,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_gold', 'obsidian_ember', 'frost_thane'], 'iron_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['royal_crown', 'war_helm', 'bare_brow'], 'royal_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_gold: {
            tunic: '#9E2B38', fur: '#DCD2C4', leather: '#4E311E', steel: '#7D8795',
            gold: '#D4A24C', skin: '#F0BEA0', beard: '#7A3E20', gem: '#FF3B6B'
        },
        obsidian_ember: {
            tunic: '#353B46', fur: '#504A46', leather: '#3A2418', steel: '#4A515E',
            gold: '#D99438', skin: '#E9B596', beard: '#363236', gem: '#FF9E2C'
        },
        frost_thane: {
            tunic: '#2C5682', fur: '#E6EFF7', leather: '#44352B', steel: '#A4B4C6',
            gold: '#CFA958', skin: '#F2C6AC', beard: '#C6D0DC', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.64 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.212 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.295 * S,
        lowerLegLen: 0.295 * S,
        soleH: 0.048 * S,
        hasRoyalCape: pauldronsTier >= 2
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_dwarf_fur', 'secondary_trim', { color: pal.fur, roughness: 0.90, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_dwarf_steel', 'primary_surface', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matGold = makeMat('mat_dwarf_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matBeard = makeMat('mat_dwarf_beard', 'primary_surface', { color: pal.beard, roughness: 0.56, metalness: 0.03, aoBottom: 0.72 });
    const matGem = makeMat('mat_dwarf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_dwarf_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#2A2320';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.24, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.08);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.08);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.22, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.30);
        ctx.lineTo(cx + w * 0.09, cy - h * 0.16);
        ctx.lineTo(cx, cy - h * 0.02);
        ctx.lineTo(cx - w * 0.09, cy - h * 0.16);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dwarf_skin) matByName.mat_dwarf_skin.color.set(p.skin);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_fur) matByName.mat_dwarf_fur.color.set(p.fur);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_steel) matByName.mat_dwarf_steel.color.set(p.steel);
        if (matByName.mat_dwarf_gold) matByName.mat_dwarf_gold.color.set(p.gold);
        if (matByName.mat_dwarf_beard) matByName.mat_dwarf_beard.color.set(p.beard);
        if (matByName.mat_dwarf_gem) {
            matByName.mat_dwarf_gem.color.set(g);
            setDayEmissive(matByName.mat_dwarf_gem, g, 0.28);
            setNightEmissive(matByName.mat_dwarf_gem, g, 1.45);
        }
        if (matByName.decal_dwarf_crest) {
            setDayEmissive(matByName.decal_dwarf_crest, g, 0.12);
            setNightEmissive(matByName.decal_dwarf_crest, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.022 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.48, {
        isTrimBand: true, thickness: 0.012 * S
    });
    const trimBandMesh = markNamedPart(makeMesh('cuirass_gold_trim', trimBandGeo, matGold));
    trimBandMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(trimBandMesh);
    trimBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.048 * S, 0.142 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.088 * S, 0.028 * S, 0.014 * S, 2, 2.5), 0.12);
    const buckleMesh = markNamedPart(makeMesh('belt_buckle', buckleGeo, matGold));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    mountSurfaceDecal('belt_crest_decal', buckleMesh, decalCrest, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, -0.02 * S],
        [-L.torsoW * 0.42, 0.14 * S, 0.04 * S],
        { inBackMountSpace: false, strapWidth: 0.046 * S, strapThick: 0.014 * S, clearance: 0.024 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const strapClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, -0.34, 0.018 * S);
    const strapClaspGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const strapClasp = makeMesh('bandolier_clasp', strapClaspGeo, matGold);
    strapClasp.position.set(strapClaspPos[0], strapClaspPos[1], strapClaspPos[2]);
    strapClasp.rotation.set(0, -0.34, -0.45);
    trunk.torsoPivot.add(strapClasp);
    strapClaspGeo.dispose();

    const pouchGeo = makeRoundedBox(0.092 * S, 0.115 * S, 0.064 * S, 0.018 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pelvisW * 0.50 + 0.028 * S, 0.015 * S, 0.028 * S);
    pouchMesh.rotation.set(0, 0.18, -0.08);
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matGold);
    pouchClasp.position.set(0.046 * S, 0.012 * S, 0);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const flaskGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.038 * S, 0.028 * S], [0.034 * S, 0.072 * S],
        [0.014 * S, 0.088 * S], [0.018 * S, 0.104 * S], [0, 0.106 * S]
    ], 12);
    const flaskMesh = makeMesh('hip_flask_r', flaskGeo, matGold);
    flaskMesh.position.set(-(pelvisW * 0.50 + 0.024 * S), -0.03 * S, -0.015 * S);
    flaskMesh.rotation.set(0.12, 0, 0.16);
    trunk.hipsPivot.add(flaskMesh);
    flaskGeo.dispose();

    const rNeck = 0.064 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.94, rNeck, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const furCollarGeo = makeLatheProfile([
        [0.078 * S, 0], [0.158 * S, 0.008 * S], [0.172 * S, 0.038 * S],
        [0.146 * S, 0.072 * S], [0.082 * S, 0.062 * S], [0.078 * S, 0]
    ], 16, [1.14, 1.0, 0.92]);
    const furCollar = markNamedPart(makeMesh('fur_mantle_collar', furCollarGeo, matFur));
    furCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), -0.008 * S);
    trunk.upperTorsoHost.add(furCollar);
    furCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.060 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'single', showLash: false, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 8, 9, 0.010 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.014 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 36, 10, 0.008 * S);
        const browGeo = makeTaperedTube([browP0, browP1, browP2], [0.018 * S, 0.022 * S, 0.012 * S], 10, 8);
        const browMesh = makeMesh(`dwarf_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBeard);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const beardGeo = makeLatheProfile([
        [0, -0.24 * S], [0.058 * S, -0.22 * S], [0.118 * S, -0.14 * S],
        [0.142 * S, -0.04 * S], [0.128 * S, 0.03 * S], [0.062 * S, 0.045 * S], [0, 0.035 * S]
    ], 16, [1.18, 1.0, 0.72]);
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matBeard));
    beardMain.position.set(0, L.headH * 0.14, L.headRz * 0.64);
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const mPts = [
            [sgn * 0.006 * S, L.headH * 0.29, L.headRz * 0.96],
            [sgn * 0.075 * S, L.headH * 0.27, L.headRz * 1.04],
            [sgn * 0.155 * S, L.headH * 0.21, L.headRz * 0.90],
            [sgn * 0.195 * S, L.headH * 0.25, L.headRz * 0.74]
        ];
        const mGeo = makeTaperedTube(mPts, [0.026 * S, 0.032 * S, 0.024 * S, 0.011 * S], 12, 8);
        const mMesh = makeMesh(`dwarf_mustache_${sgn > 0 ? 'l' : 'r'}`, mGeo, matBeard);
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push(mMesh);
        mGeo.dispose();

        const side = sgn > 0 ? 'l' : 'r';
        const braidLen = side === 'l' ? 0.26 * S : 0.22 * S;
        const braidPivot = makeBonePivot(`braid_${side}_pivot`, trunk.headPivot, [sgn * 0.078 * S, L.headH * 0.02, L.headRz * 0.74], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 35], z: [-22, 22] }
        });
        const braidPts = [
            [0, 0, 0],
            [sgn * 0.018 * S, -braidLen * 0.48, 0.022 * S],
            [sgn * 0.008 * S, -braidLen, 0.012 * S]
        ];
        const braidRig = makeSkinnedTube(`beard_braid_${side}`, braidPts, [0.034 * S, 0.028 * S, 0.014 * S], matBeard, {
            boneCount: 2, bonePrefix: `braid_${side}_`, parent: braidPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
        });
        const ringGeo = new THREE.TorusGeometry(0.027 * S, 0.0075 * S, 8, 12);
        const ring1 = makeMesh(`braid_ring_${side}_1`, ringGeo, matGold);
        ring1.rotation.x = Math.PI * 0.5;
        ring1.position.set(0, -braidLen * 0.22, 0.006 * S);
        braidRig.bones[0].add(ring1);
        if (side === 'l') {
            const ring2 = makeMesh('braid_ring_l_2', ringGeo, matGold);
            ring2.rotation.x = Math.PI * 0.5;
            ring2.position.set(0, -braidLen * 0.30, 0.002 * S);
            braidRig.tipBone.add(ring2);
        }
        ringGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle || 'broad_veteran',
        mouthStyle: roleProfile.mouthStyle || 'stoic_line',
        extraFeatureMeshes: [
            { mesh: beardMain, partRole: 'beard' },
            { mesh: mustacheMeshes[0], partRole: 'beard' },
            { mesh: mustacheMeshes[1], partRole: 'beard' }
        ]
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, {
        underHelmet: headgearStyle === 'war_helm',
        showCap: true
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'royal_crown') {
        const rCrownIn = L.headRx * 0.88;
        const rCrownOut = L.headRx * 1.06;
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCrownIn, 0], [rCrownOut, 0], [rCrownOut * 1.04, 0.085 * S],
            [rCrownIn * 1.02, 0.085 * S], [rCrownIn, 0]
        ], 20, [1.0, 1.0, 0.94]), 0.14);
        const crownBand = markNamedPart(makeMesh('royal_crown_band', crownBandGeo, matGold));
        crownBand.position.set(0, L.headH * 0.78, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireShape = [[-0.030 * S, 0], [0.030 * S, 0], [0.018 * S, 0.088 * S], [0, 0.125 * S], [-0.018 * S, 0.088 * S]];
        const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spireShape, 0.018 * S, 0.005 * S, { axis: 'z' }), 0.15);
        const spireAngles = [0, 0.78, -0.78, 1.85, -1.85];
        for (const [idx, ang] of spireAngles.entries()) {
            const spire = makeMesh(`crown_spire_${idx}`, spireGeo, matGold);
            const hScale = idx === 0 ? 1.22 : 0.92;
            spire.scale.set(1, hScale, 1);
            spire.position.set(Math.sin(ang) * rCrownOut * 0.95, L.headH * 0.85, Math.cos(ang) * rCrownOut * 0.90);
            spire.rotation.y = ang;
            trunk.headPivot.add(spire);
        }
        spireGeo.dispose();

        const crownGemGeo = makeRoundedBox(0.038 * S, 0.052 * S, 0.024 * S, 0.010 * S, 2, 2.2);
        const crownGem = markNamedPart(makeMesh('crown_front_gem', crownGemGeo, matGem, false));
        crownGem.position.set(0, L.headH * 0.855, rCrownOut * 0.98);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'war_helm') {
        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.13, sideExpand: 1.11, backExpand: 1.10,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 20, faceBotElevDeg: -14,
            chinGuard: false, browPeak: 0.022 * S, crownRidge: 0.026 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('dwarf_war_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.115 * S, 0.022 * S, 0.007 * S, 2, 2.4), 0.12);
        const nasalMesh = makeMesh('helm_nasal_guard', nasalGeo, matGold);
        nasalMesh.position.set(0, L.headH * 0.56, L.headRz * 1.14);
        trunk.headPivot.add(nasalMesh);
        nasalGeo.dispose();

        const helmGemGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.2);
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.position.set(0, L.headH * 0.67, L.headRz * 1.13);
        trunk.headPivot.add(helmGem);
        helmGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hPts = [
                [sgn * L.headRx * 1.02, L.headH * 0.68, 0.01 * S],
                [sgn * L.headRx * 1.48, L.headH * 0.78, 0.04 * S],
                [sgn * L.headRx * 1.62, L.headH * 1.02, 0.10 * S],
                [sgn * L.headRx * 1.42, L.headH * 1.20, 0.15 * S]
            ];
            const hGeo = makeTaperedTube(hPts, [0.038 * S, 0.030 * S, 0.020 * S, 0.006 * S], 14, 10);
            const hMesh = makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hGeo, matFur);
            trunk.headPivot.add(hMesh);
            hGeo.dispose();

            const cuffGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
            const cuffMesh = makeMesh(`helm_horn_ring_${sgn > 0 ? 'l' : 'r'}`, cuffGeo, matGold);
            cuffMesh.position.set(sgn * L.headRx * 1.12, L.headH * 0.70, 0.018 * S);
            cuffMesh.rotation.set(0, Math.PI * 0.5, sgn * 0.35);
            trunk.headPivot.add(cuffMesh);
            cuffGeo.dispose();
        }
    } else {
        const bandGeo = makeLatheProfile([
            [L.headRx * 0.90, 0], [L.headRx * 1.04, 0], [L.headRx * 1.04, 0.038 * S],
            [L.headRx * 0.90, 0.038 * S], [L.headRx * 0.90, 0]
        ], 18, [1.0, 1.0, 0.94]);
        const browBand = markNamedPart(makeMesh('thane_circlet', bandGeo, matGold));
        browBand.position.set(0, L.headH * 0.76, 0);
        trunk.headPivot.add(browBand);
        bandGeo.dispose();

        const bandGemGeo = makeRoundedBox(0.030 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const bandGem = makeMesh('circlet_gem', bandGemGeo, matGem, false);
        bandGem.position.set(0, L.headH * 0.78, L.headRx * 0.99);
        trunk.headPivot.add(bandGem);
        bandGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.10);
        const bracerMesh = markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matSteel));
        arm.lowerAttachFrame.add(bracerMesh);
        bracerGeo.dispose();

        const bracerTrimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.18, yEndFrac: 0.34, clearance: 0.019 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, bracerTrimGeo, matGold));
        bracerTrimGeo.dispose();

        const bracerGemGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2);
        const bracerGem = makeMesh(`bracer_gem_${side}`, bracerGemGeo, matGem, false);
        bracerGem.position.set(sgn * 0.064 * S, -L.lowerArmLen * 0.45, 0);
        arm.lowerAttachFrame.add(bracerGem);
        bracerGemGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.15 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.15 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.96, 0.034 * S, 0.030 * S, 2.5 / Math.max(0.05, pW), 0.8, { oval: 0.4 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matGold);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pTrim.position.set(sgn * (pW * 0.42), 0.008 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.135 * S, 0.010 * S, 2, 2.4), 0.14);
                const ridgeMesh = makeMesh(`pauldron_crest_${side}`, ridgeGeo, matGold);
                ridgeMesh.position.set(sgn * (pW * 0.28), 0.068 * S, 0);
                ridgeMesh.rotation.z = -sgn * 0.36;
                pPivot.add(ridgeMesh);
                ridgeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-14, 14], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.044 * S, 0.016 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`knee_greave_${side}`, kneeGeo, matSteel);
        kneeMesh.position.set(0, -0.025 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const kneeStudGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.2);
        const kneeStud = makeMesh(`knee_stud_${side}`, kneeStudGeo, matGold);
        kneeStud.position.set(0, 0, 0.020 * S);
        kneeMesh.add(kneeStud);
        kneeStudGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSteel, hardware: matGold
        }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    if (L.hasRoyalCape) {
        buildHumanoidCape(torsoSpec, trunk, matTunic, {
            scale: S, style: 'full_cape', length: 0.64 * S, flareZ: -0.11 * S,
            claspMat: matGold, shoulderStrap: true
        });
    } else {
        const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.042 * S, 0.014 * S, 2, 2.4), 0.12);
        const backPlate = markNamedPart(makeMesh('back_forge_plate', backPlateGeo, matSteel));
        backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.50 + 0.022 * S));
        trunk.upperTorsoHost.add(backPlate);
        backPlateGeo.dispose();

        const backBossGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.052 * S, 0.020 * S], [0.028 * S, 0.032 * S], [0, 0.034 * S]
        ], 14);
        const backBoss = makeMesh('back_forge_boss', backBossGeo, matGold);
        backBoss.rotation.x = -Math.PI * 0.5;
        backBoss.position.set(0, 0, -0.018 * S);
        backPlate.add(backBoss);
        backBossGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.50, 0.04 * S, 0.06 * S], [0, 0.25, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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