// Asset: goblin_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: orc_monster

export const meta = {
    id: 'goblin_guard',
    name: 'Goblin Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'guard', 'monster', 'orc_monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_sentry', options: ['moss_sentry', 'iron_raider', 'cavern_stalker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_pot', options: ['iron_pot', 'spiked_helm', 'mohawk_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Sentry', values: { colorway: 'moss_sentry', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'iron_pot', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Runt Scout', values: { colorway: 'moss_sentry', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warboss Guard', values: { colorway: 'iron_raider', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'spiked_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cavern Watch', values: { colorway: 'cavern_stalker', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'spiked_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare-Headed Brawler', values: { colorway: 'iron_raider', accentColor: '#FF3B6B', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'mohawk_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_spiked_spear', 'goblin_scrap_buckler', 'dungeon_watch_brazier', 'cave_guard_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_sentry', 'iron_raider', 'cavern_stalker'], 'moss_sentry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['iron_pot', 'spiked_helm', 'mohawk_bare'], 'iron_pot');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_sentry: {
            skin: '#6E9C4E', blush: '#94A65A', cloth: '#B83B44', leather: '#5A3A22',
            iron: '#464E59', brass: '#D4A24C', hair: '#302620', bone: '#EAE0C8', gem: '#FF9E2C'
        },
        iron_raider: {
            skin: '#6A8A62', blush: '#8A9666', cloth: '#C45A2C', leather: '#3E352F',
            iron: '#586370', brass: '#C79348', hair: '#262A34', bone: '#E6DBC2', gem: '#FF4D3B'
        },
        cavern_stalker: {
            skin: '#4F7D68', blush: '#6E8F7B', cloth: '#6B3A6E', leather: '#2D2B38',
            iron: '#3A414A', brass: '#B89A58', hair: '#232732', bone: '#DFD8C4', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, roleHint: 'orc_monster' });
    const pal = PALETTES[colorway] || PALETTES.moss_sentry;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, buildWidth, pauldronsTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.43 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.315 * S, lowerLegLen: 0.315 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_goblin_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_goblin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.2 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_goblin_bone', 'primary_surface', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_goblin_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.62);
        ctx.lineTo(cx + rOuter * 0.54, cy + rOuter * 0.46);
        ctx.lineTo(cx, cy + rOuter * 0.22);
        ctx.lineTo(cx - rOuter * 0.54, cy + rOuter * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.bone;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * rOuter * 0.28, cy + rOuter * 0.32);
            ctx.lineTo(cx + sgn * rOuter * 0.14, cy - rOuter * 0.24);
            ctx.lineTo(cx + sgn * rOuter * 0.42, cy + rOuter * 0.12);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_sentry;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_blush) matByName.mat_goblin_blush.color.set(p.blush);
        if (matByName.mat_goblin_cloth) matByName.mat_goblin_cloth.color.set(p.cloth);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.iron);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.22);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Torso, Pelvis & Layered Guard Armor ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.07 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.019 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('goblin_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('goblin_crest_decal', cuirassMesh, decalCrest, [0.115 * S, 0.115 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.022 * S, 0.01 * S, 2, 2.4);
    const buckleMesh = makeMesh('goblin_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const gemGeo = new THREE.OctahedronGeometry(0.018 * S, 1);
    const beltGem = makeMesh('goblin_belt_gem', gemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    gemGeo.dispose();

    // ---- Hero Asymmetry: Diagonal Bandolier + Right Hip Pouch + Left Trophy Tusk ----
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.005 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.005 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('goblin_bandolier', bandGeo, matLeather)));
    bandGeo.dispose();

    const rStud = 0.011 * S;
    for (const [idx, frac] of [0.34, 0.66].entries()) {
        const studAng = 0.45 - frac * 1.15;
        const studY = L.torsoH * (0.84 - frac * 0.56);
        const sp = torsoSpec.evalOuterSurfaceAt(studY, studAng, 0.018 * S);
        const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.012 * S, 8);
        const stud = makeMesh(`bandolier_stud_${idx + 1}`, studGeo, matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.x = Math.PI * 0.5;
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.48, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.075 * S, 0.016 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('goblin_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.074 * S, 0.036 * S, 0.082 * S, 0.01 * S, 2, 2.4);
    const flapMesh = makeMesh('goblin_pouch_flap', flapGeo, matCloth, false);
    flapMesh.position.set(pouchPos[0] - 0.004 * S, pouchPos[1] + 0.036 * S, pouchPos[2]);
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const claspMesh = makeMesh('goblin_pouch_clasp', claspGeo, matBrass, false);
    claspMesh.position.set(pouchPos[0] - 0.036 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const trophyPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.42, 0.012 * S);
    const trophyGeo = makeTaperedTube([[0, 0, 0], [0.018 * S, -0.042 * S, 0.012 * S], [0.008 * S, -0.075 * S, 0.026 * S]], [0.013 * S, 0.009 * S, 0.003 * S], 10, 8);
    const trophyMesh = makeMesh('goblin_trophy_tusk', trophyGeo, matBone, false);
    trophyMesh.position.set(trophyPos[0], trophyPos[1], trophyPos[2]);
    trunk.torsoPivot.add(trophyMesh);
    trophyGeo.dispose();

    // ---- Dedicated Back-3/4 Focal Anchor: Guard Pack + Iron Frame + Watch Lantern ----
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.006 * S);
    const backZ = -(backSlice.rz + 0.035 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const packGeo = makeRoundedBox(0.21 * S, 0.20 * S, 0.105 * S, 0.028 * S, 2, 2.3);
    const packMesh = markNamedPart(makeMesh('goblin_guard_pack', packGeo, matLeather));
    packMesh.position.set(0, packY, backZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -0.115 * S], [0.044 * S, -0.112 * S], [0.048 * S, 0], [0.044 * S, 0.112 * S], [0, 0.115 * S]
    ], 14);
    const bedrollMesh = makeMesh('goblin_back_roll', bedrollGeo, matCloth);
    bedrollMesh.rotation.z = Math.PI * 0.5;
    bedrollMesh.position.set(0, packY + 0.108 * S, backZ - 0.004 * S);
    trunk.upperTorsoHost.add(bedrollMesh);
    bedrollGeo.dispose();

    for (const [idx, sx] of [-0.068 * S, 0.068 * S].entries()) {
        const strapGeo = makeRoundedBox(0.024 * S, 0.22 * S, 0.115 * S, 0.006 * S, 2, 2.4);
        const strapMesh = makeMesh(`goblin_pack_strap_${idx + 1}`, strapGeo, matIron, false);
        strapMesh.position.set(sx, packY, backZ);
        trunk.upperTorsoHost.add(strapMesh);
        strapGeo.dispose();
    }

    const lanternX = 0.078 * S;
    const lanternY = packY - 0.125 * S;
    const lanternZ = backZ - 0.022 * S;
    const lCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0.006 * S], [0.018 * S, 0.026 * S], [0, 0.032 * S]], 10);
    const lCap = makeMesh('goblin_lantern_cap', lCapGeo, matBrass, false);
    lCap.position.set(lanternX, lanternY + 0.024 * S, lanternZ);
    trunk.upperTorsoHost.add(lCap);
    lCapGeo.dispose();

    const lCoreGeo = makeLatheProfile([[0, -0.028 * S], [0.024 * S, -0.022 * S], [0.026 * S, 0.022 * S], [0, 0.028 * S]], 10);
    const lCore = markNamedPart(makeMesh('goblin_watch_lantern', lCoreGeo, matGem, false));
    lCore.position.set(lanternX, lanternY, lanternZ);
    trunk.upperTorsoHost.add(lCore);
    lCoreGeo.dispose();

    // ---- Soft-Skinned Rear Waist Tabard ----
    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 35], z: [-18, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.20 * S, 0.28 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.18,
        curveZ: -0.04 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('goblin_rear_tabard', tabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard_back', axis: 'y', invert: true, parent: tabardPivot, ignoreGroundAlign: true
    });
    tabardRig.mesh.receiveShadow = false;
    tabardGeo.dispose();

    // ---- Neck, Vinyl Head, Articulated Ears, Eyes & Feral Facial Features ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.01 * S, 0.007 * S, 2, 2.5);
        const blush = makeMesh(`blush_${sideTag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();

        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${sideTag}_pivot`, trunk.headPivot, [earAnchor[0], headCenterY + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: sideTag === 'l' ? { y: [-20, 20], z: [-18, 24] } : { y: [-20, 20], z: [-24, 18] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.085 * S, 0.025 * S, -0.025 * S],
            [sgn * 0.165 * S, 0.068 * S, -0.052 * S],
            [sgn * 0.225 * S, 0.095 * S, -0.068 * S]
        ], [0.044 * S, 0.034 * S, 0.019 * S, 0.005 * S], 12, 10, { profile: 'blade_lock', aspect: 0.45, widthHint: [0, 1, 0] });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${sideTag}`, earGeo, matSkin)));
        earGeo.dispose();

        if (sideTag === 'l') {
            const rRing = 0.022 * S;
            const ringGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 16);
            const earRing = makeMesh('goblin_ear_ring_l', ringGeo, matBrass, false);
            earRing.position.set(sgn * 0.125 * S, 0.022 * S, -0.036 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    // ---- Headgear & Hair (`iron_pot` | `spiked_helm` | `mohawk_bare`) ----
    if (headgearStyle === 'mohawk_bare') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'dome_helm', expand: 0.022 * S, crownExpand: 0.028 * S, wallThick: 0.015 * S,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 22, browOverhang: 0.018 * S, napeFlare: 0.016 * S, rimBevel: 0.004 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('goblin_helm_shell', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const nasalPt = evalVinylHeadPoint(L.headH, 0, 18, 0.032 * S);
        const nasalGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const nasalGuard = makeMesh('goblin_helm_nasal', nasalGeo, matBrass, false);
        nasalGuard.position.set(nasalPt[0], headCenterY + nasalPt[1], nasalPt[2]);
        trunk.headPivot.add(nasalGuard);
        nasalGeo.dispose();

        for (const [idx, az] of [-52, -26, 26, 52].entries()) {
            const rp = evalVinylHeadPoint(L.headH, az, 26, 0.034 * S);
            const rvGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            const rv = makeMesh(`goblin_helm_rivet_${idx + 1}`, rvGeo, matBrass, false);
            rv.position.set(rp[0], headCenterY + rp[1], rp[2]);
            trunk.headPivot.add(rv);
            rvGeo.dispose();
        }

        if (headgearStyle === 'spiked_helm') {
            const spikeBaseY = headCenterY + L.headH * 0.54;
            const spikeGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0.004 * S], [0.038 * S, 0.02 * S],
                [0.022 * S, 0.032 * S], [0.014 * S, 0.095 * S], [0.004 * S, 0.145 * S], [0, 0.155 * S]
            ], 12);
            const spikeMesh = markNamedPart(makeMesh('goblin_helm_spike', spikeGeo, matBrass));
            spikeMesh.position.set(0, spikeBaseY, 0);
            trunk.headPivot.add(spikeMesh);
            spikeGeo.dispose();
        }
    }

    // ---- Skinned Arms, Bracers, Mitten Hands & Tiered Articulated Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.06 * S, rJoint: 0.05 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const bandGeoArm = makeConformedLimbCuff(arm, { yStartFrac: 0.25, yEndFrac: 0.48, clearance: 0.02 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_band_${side}`, bandGeoArm, matBrass, false));
        bandGeoArm.dispose();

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
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pSpikeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.004 * S], [0.012 * S, 0.048 * S], [0.003 * S, 0.082 * S], [0, 0.088 * S]], 10);
                const pSpike = makeMesh(`pauldron_spike_${side}`, pSpikeGeo, matBrass, false);
                pSpike.position.set(sgn * (pW * 0.52), 0.032 * S, 0);
                pSpike.rotation.z = -sgn * 0.55;
                pPivot.add(pSpike);
                pSpikeGeo.dispose();
            }
        }
    }

    // ---- Skinned Legs, Knee Guards & Iron-Capped Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.078 * S, 0.072 * S, 0.016 * S, 9.0 / Math.max(0.05, S), 6.0 / Math.max(0.05, S), { oval: 0.78 }), 0.10);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.015 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass, trim: matIron
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Sockets + Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(backSlice.rz + 0.095 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear', 'ammo_quiver'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.48, 0.05 * S, 0.08 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.08 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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