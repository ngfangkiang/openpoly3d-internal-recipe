// Asset: valkyrie | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi Nordic Valkyrie Shieldmaiden with articulated avian wings, winged helm, layered cuirass, and asymmetric bandolier.
export const meta = {
    id: 'valkyrie',
    name: 'Nordic Valkyrie',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'valkyrie', 'paladin', 'nordic', 'fantasy', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'valhalla_gold', options: ['valhalla_gold', 'frost_shieldmaiden', 'twilight_valkyrie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'winged_helm', options: ['winged_helm', 'golden_circlet', 'none'] },
        backGear: { type: 'select', group: 'structure', default: 'avian_wings', options: ['avian_wings', 'nordic_cape', 'none'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valhalla Valkyrie', values: { colorway: 'valhalla_gold', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'winged_helm', backGear: 'avian_wings', scale: 1.0 } },
        compact_min: { label: 'Unarmored Squire', values: { colorway: 'valhalla_gold', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', backGear: 'none', scale: 0.85 } },
        grand_max: { label: 'Sovereign Chooser', values: { colorway: 'valhalla_gold', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'winged_helm', backGear: 'avian_wings', scale: 1.2 } },
        night_or_state: { label: 'Twilight Valkyrie', values: { colorway: 'twilight_valkyrie', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'golden_circlet', backGear: 'avian_wings', scale: 1.0 } },
        alt_silhouette: { label: 'Frost Shieldmaiden', values: { colorway: 'frost_shieldmaiden', accentColor: '#7CE8FF', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'golden_circlet', backGear: 'nordic_cape', scale: 1.0 } }
    },
    relatedAssets: ['valkyrie_runic_spear', 'nordic_round_shield', 'winged_pegasus_mount', 'bifrost_rune_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeBonePivot, mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['valhalla_gold', 'frost_shieldmaiden', 'twilight_valkyrie'], 'valhalla_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['winged_helm', 'golden_circlet', 'none'], 'winged_helm');
    const backGear = pick(options.backGear, ['avian_wings', 'nordic_cape', 'none'], 'avian_wings');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, backGear, scale: S });

    const PALETTES = {
        valhalla_gold: {
            tunic: '#2F4D8A', cape: '#B83344', leather: '#5A3A22', armor: '#C4CED8',
            gold: '#D8A648', featherMain: '#F4F0E8', featherCovert: '#E5D3B3',
            skin: '#F4C6A8', hair: '#E3B964', sole: '#2F2520', gem: '#00E5FF'
        },
        frost_shieldmaiden: {
            tunic: '#2C5E7A', cape: '#3A7CA5', leather: '#4B3A30', armor: '#D2DCE6',
            gold: '#A8C0D4', featherMain: '#EEF6FC', featherCovert: '#BDD7EA',
            skin: '#F2C8B2', hair: '#D9E4EE', sole: '#262C34', gem: '#7CE8FF'
        },
        twilight_valkyrie: {
            tunic: '#32294A', cape: '#6A2C54', leather: '#2E2633', armor: '#485062',
            gold: '#CFA052', featherMain: '#383E4F', featherCovert: '#5B4E70',
            skin: '#EAC0AA', hair: '#2A2D38', sole: '#1D1F26', gem: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.valhalla_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        wingHumerus: 0.24 * S, wingRadius: 0.28 * S, wingManus: 0.24 * S
    });

    const matSkin = makeMat('mat_valk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_valk_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_valk_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_valk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_valk_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matGold = makeMat('mat_valk_gold', 'metal_hardware', { color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matFeatherMain = makeMat('mat_valk_feather_main', 'primary_surface', { color: pal.featherMain, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold' });
    const matFeatherCovert = makeMat('mat_valk_feather_covert', 'secondary_trim', { color: pal.featherCovert, roughness: 0.56, metalness: 0.06, microKind: 'cloth_fold' });
    const matHair = makeMat('mat_valk_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_valk_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matBlush = makeMat('mat_valk_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_valk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('mat_valk_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1E2636';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineJoin = 'round';
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 - Math.PI * 0.5;
            const tx = cx + Math.cos(a) * rOuter * 0.14;
            const ty = cy + Math.sin(a) * rOuter * 0.14;
            ctx.beginPath();
            for (let k = 0; k < 3; k++) {
                const ka = a + (k * Math.PI * 2) / 3;
                const px = tx + Math.cos(ka) * rOuter * 0.42;
                const py = ty + Math.sin(ka) * rOuter * 0.42;
                if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12, nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.valhalla_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_valk_tunic) matByName.mat_valk_tunic.color.set(p.tunic);
        if (matByName.mat_valk_cape) matByName.mat_valk_cape.color.set(p.cape);
        if (matByName.mat_valk_leather) matByName.mat_valk_leather.color.set(p.leather);
        if (matByName.mat_valk_armor) matByName.mat_valk_armor.color.set(p.armor);
        if (matByName.mat_valk_gold) matByName.mat_valk_gold.color.set(p.gold);
        if (matByName.mat_valk_feather_main) matByName.mat_valk_feather_main.color.set(p.featherMain);
        if (matByName.mat_valk_feather_covert) matByName.mat_valk_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_valk_hair) matByName.mat_valk_hair.color.set(p.hair);
        if (matByName.mat_valk_skin) matByName.mat_valk_skin.color.set(p.skin);
        if (matByName.mat_valk_gem) {
            matByName.mat_valk_gem.color.set(g);
            setDayEmissive(matByName.mat_valk_gem, g, 0.25);
            setNightEmissive(matByName.mat_valk_gem, g, 1.35);
        }
        if (matByName.mat_valk_rune_decal) {
            setDayEmissive(matByName.mat_valk_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_valk_rune_decal, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('valk_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('valk_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const medallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medallionRimGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.018 * S, 0.024 * S, 2, 2.6);
    const medallionRim = makeMesh('chest_medallion_bezel', medallionRimGeo, matGold);
    medallionRim.position.set(medallionPos[0], trunk.toUpperTorsoY(medallionPos[1]), medallionPos[2]);
    trunk.upperTorsoHost.add(medallionRim);
    medallionRimGeo.dispose();
    mountSurfaceDecal('chest_rune_decal', medallionRim, matChestDecal, [0.072 * S, 0.072 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valk_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.6), 0.12);
    const buckle = makeMesh('belt_buckle', buckleGeo, matGold);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.008 * S, 2, 2.4);
    const beltGem = makeMesh('belt_rune_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    const beltOuter = torsoSpec.evalOuterAtY(0.05 * S, 0.006 * S);
    const tassetConfigs = [
        { name: 'waist_tasset_f', pos: [0, -0.02 * S, beltOuter.rz + 0.008 * S], rot: [0.16, 0, 0], w: 0.12 * S, h: 0.15 * S, mat: matCape },
        { name: 'waist_tasset_b', pos: [0, -0.02 * S, -(beltOuter.rz + 0.008 * S)], rot: [-0.16, Math.PI, 0], w: 0.14 * S, h: 0.16 * S, mat: matCape },
        { name: 'waist_tasset_l', pos: [beltOuter.rx + 0.008 * S, -0.015 * S, 0], rot: [0, Math.PI * 0.5, -0.18], w: 0.12 * S, h: 0.14 * S, mat: matArmor },
        { name: 'waist_tasset_r', pos: [-(beltOuter.rx + 0.008 * S), -0.015 * S, 0], rot: [0, -Math.PI * 0.5, 0.18], w: 0.12 * S, h: 0.14 * S, mat: matArmor }
    ];
    for (const tc of tassetConfigs) {
        const tGeo = bakeConvexEdgeHighlight(makeCurvedPatch(tc.w, tc.h, 0.016 * S, 1.8 / Math.max(0.05, tc.w), 0.6, { oval: 0.55 }), 0.10);
        const tMesh = makeMesh(tc.name, tGeo, tc.mat);
        tMesh.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
        tMesh.rotation.set(tc.rot[0], tc.rot[1], tc.rot[2]);
        trunk.torsoPivot.add(tMesh);
        tGeo.dispose();
    }

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [-L.torsoW * 0.38, L.torsoH * 0.90, 0.02 * S], [L.torsoW * 0.42, 0.10 * S, 0.03 * S], {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.032 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(makeMesh('valk_bandolier_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, -0.45, 0.012 * S);
    const claspGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.020 * S, 0.010 * S, 2, 2.5);
    const claspMesh = makeMesh('bandolier_gold_clasp', claspGeo, matGold);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.25, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouch = makeMesh('hip_rune_pouch_l', pouchGeo, matLeather);
    pouch.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    pouch.rotation.set(0, 0.25, -0.10);
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.066 * S, 0.036 * S, 0.076 * S, 0.010 * S, 2, 2.5);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matGold);
    pouchFlap.position.set(pouchAnchor[0] + 0.004 * S, pouchAnchor[1] + 0.026 * S, pouchAnchor[2]);
    pouchFlap.rotation.set(0, 0.25, -0.10);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, Math.PI, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.12);
    const backPlate = markNamedPart(makeMesh('back_wing_harness_plate', backPlateGeo, matGold));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backGemGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.022 * S, 0.012 * S, 2, 2.4);
    const backGem = makeMesh('back_harness_gem', backGemGeo, matGem, false);
    backGem.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.018 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    const rCollar = 0.078 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, 0, Math.cos(a) * rCollar * 0.94]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 24, 10, { closed: true, profile: 'd_trim' });
    const collarMesh = makeMesh('neck_gold_gorget', collarGeo, matGold);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('valk_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'sculpted_cavity'
    });

    const hairStyleName = headgearStyle === 'none' ? 'ponytail' : 'mage_waves';
    const hair = buildStylizedHairstyle(L.headH, hairStyleName, matHair, {
        hasAhoge: headgearStyle !== 'winged_helm',
        underHelmet: headgearStyle === 'winged_helm',
        claspMat: matGold
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'winged_helm') {
        const helmGroup = makeGroup('valkyrie_helm_group');
        helmGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmGroup);

        const helmCfg = {
            style: 'open_face', expand: 1.075, crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.08,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -36,
            browPeak: 0.014 * S, browOverhang: 0.012 * S, crownRidge: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        helmGroup.add(markNamedPart(makeMesh('valkyrie_winged_helm', helmGeo, matArmor)));
        helmGeo.dispose();

        const browPos = evalVinylHeadPoint(L.headH, 0, 30, 0.028 * S);
        const browCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.024 * S, 0.010 * S, 2, 2.4), 0.12);
        const browCrest = makeMesh('helm_brow_crest', browCrestGeo, matGold);
        browCrest.position.set(browPos[0], browPos[1], browPos[2]);
        helmGroup.add(browCrest);
        browCrestGeo.dispose();

        const browGemGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browPos[0], browPos[1], browPos[2] + 0.012 * S);
        helmGroup.add(browGem);
        browGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPt = evalVinylHeadPoint(L.headH, sgn * 84, 18, 0.020 * S);
            const bossGeo = makeRoundedBox(0.028 * S, 0.054 * S, 0.054 * S, 0.010 * S, 2, 2.5);
            const boss = makeMesh(`helm_wing_boss_${side}`, bossGeo, matGold);
            boss.position.set(earPt[0], earPt[1], earPt[2]);
            helmGroup.add(boss);
            bossGeo.dispose();

            const featherSpecs = [
                { len: 0.21 * S, w: 0.056 * S, pitch: -0.78, yaw: sgn * 0.36, dy: 0.022 * S, dz: -0.008 * S, mat: matFeatherMain },
                { len: 0.16 * S, w: 0.048 * S, pitch: -0.52, yaw: sgn * 0.42, dy: 0.004 * S, dz: -0.012 * S, mat: matFeatherCovert },
                { len: 0.11 * S, w: 0.040 * S, pitch: -0.26, yaw: sgn * 0.46, dy: -0.012 * S, dz: -0.014 * S, mat: matGold }
            ];
            featherSpecs.forEach((fs, idx) => {
                const fGeo = makeFeatherGeo(fs.len, fs.w, 0.012 * S, { side, style: 'avian_organic', droop: 0.012 * S });
                const fMesh = makeMesh(`helm_wing_feather_${side}_${idx}`, fGeo, fs.mat);
                fMesh.position.set(earPt[0] + sgn * 0.012 * S, earPt[1] + fs.dy, earPt[2] + fs.dz);
                fMesh.rotation.set(Math.PI + fs.pitch, fs.yaw, sgn * 0.18);
                helmGroup.add(fMesh);
                fGeo.dispose();
            });
        }
    } else if (headgearStyle === 'golden_circlet') {
        const circGroup = makeGroup('valkyrie_circlet_group');
        circGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circGroup);

        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -105 + (i / 14) * 210;
            const peakLift = Math.max(0, 1 - Math.abs(az) / 45) * 8;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26 + peakLift, 0.024 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { profile: 'd_trim' });
        circGroup.add(markNamedPart(makeMesh('valkyrie_circlet_band', bandGeo, matGold)));
        bandGeo.dispose();

        const cPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const cGemGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const cGem = makeMesh('circlet_center_gem', cGemGeo, matGem, false);
        cGem.position.set(cPt[0], cPt[1], cPt[2]);
        circGroup.add(cGem);
        cGemGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPt = evalVinylHeadPoint(L.headH, sgn * 56, 30, 0.026 * S);
            const wGeo = makeFeatherGeo(0.12 * S, 0.038 * S, 0.010 * S, { side, style: 'avian_organic', droop: 0.008 * S });
            const wMesh = makeMesh(`circlet_wing_${side}`, wGeo, matGold);
            wMesh.position.set(wPt[0], wPt[1], wPt[2]);
            wMesh.rotation.set(Math.PI - 0.65, sgn * 0.45, sgn * 0.22);
            circGroup.add(wMesh);
            wGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, bracerGeo, matArmor));
        bracerGeo.dispose();

        const trimCuffGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.14, yEndFrac: 0.34, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_gold_trim_${side}`, trimCuffGeo, matGold));
        trimCuffGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, pH * 0.44, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.68 }), 0.12);
            const pRim = makeMesh(`pauldron_gold_rim_${side}`, pRimGeo, matGold);
            pRim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pRim.position.set(sgn * (pW * 0.38), 0.034 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const pFinGeo = makeFeatherGeo(0.13 * S, 0.044 * S, 0.012 * S, { side, style: 'avian_organic', droop: 0.008 * S });
                const pFin = makeMesh(`pauldron_wing_crest_${side}`, pFinGeo, matGold);
                pFin.position.set(sgn * (pW * 0.52), 0.042 * S, -0.01 * S);
                pFin.rotation.set(Math.PI - 0.55, sgn * 0.35, sgn * 0.25);
                pPivot.add(pFin);
                pFinGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, 0.034 * S, 0.018 * S, 2, 2.5), 0.12);
        const kneeGuard = makeMesh(`kneeguard_${side}`, kneeGeo, matGold);
        kneeGuard.position.set(0, -0.012 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    let computedWingSpan = 0;
    if (backGear === 'avian_wings') {
        const wingHub = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(L.torsoD * 0.5 + 0.034 * S)
        ], {
            role: 'wing_hub', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-10, 10] }
        });
        for (const side of ['l', 'r']) {
            const chain = makeBackMountWingChain(side, wingHub, {
                space: 'humanoid_back', wingType: 'avian', scale: S,
                scapulaHalfW: 0.082 * S, scapulaY: 0.01 * S, scapulaZ: -0.012 * S,
                humerusLength: L.wingHumerus, radiusLength: L.wingRadius, manusLength: L.wingManus,
                foldAmount: 0.12
            });
            buildAvianWingPlumage(chain, {
                primary: matFeatherMain, covert: matFeatherCovert, tip: matGold, frame: matGold
            }, {
                scale: S, style: 'avian_organic', scapularCount: 4, secondaryCount: 6, primaryCount: 6, chordScale: 1.04
            });
        }
        computedWingSpan = Number(((L.wingHumerus + L.wingRadius + L.wingManus + 0.12 * S) * 2).toFixed(4));
    } else if (backGear === 'nordic_cape') {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.10 * S, claspMat: matGold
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.02 * S, -0.02 * S], [0.25, 0, -0.15], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_valkyrie_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            ...(computedWingSpan > 0 ? { wingSpan: computedWingSpan } : {})
        }
    });
}