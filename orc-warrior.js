// Asset: orc_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: orc_monster (vinyl_chibi)

export const meta = {
    id: 'orc_warrior',
    name: 'Orc Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironjaw_clan', options: ['ironjaw_clan', 'bloodtusk_raider', 'ashbone_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_mohawk', options: ['war_mohawk', 'horned_helm', 'topknot_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironjaw Grunt', values: { colorway: 'ironjaw_clan', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Raider', values: { colorway: 'bloodtusk_raider', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'topknot_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warchief Juggernaut', values: { colorway: 'ironjaw_clan', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ashbone Warcry', values: { colorway: 'ashbone_shaman', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'war_mohawk', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Vanguard', values: { colorway: 'bloodtusk_raider', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_cleaver_greataxe', 'spiked_iron_buckler', 'tribal_war_banner', 'orc_stronghold_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeLatheProfile, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironjaw_clan', 'bloodtusk_raider', 'ashbone_shaman'], 'ironjaw_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['war_mohawk', 'horned_helm', 'topknot_crest'], 'war_mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ironjaw_clan: { skin: '#638A48', leather: '#5A3A22', cloth: '#B8383E', iron: '#3E454E', bone: '#E8DEC8', hair: '#282C34', rune: '#FF9E2C' },
        bloodtusk_raider: { skin: '#8A5642', leather: '#4A2E20', cloth: '#C86D2E', iron: '#363A42', bone: '#DFD1B4', hair: '#2B2320', rune: '#FF4A3B' },
        ashbone_shaman: { skin: '#68786C', leather: '#4E4238', cloth: '#6B3A5E', iron: '#6E5840', bone: '#EDE8DC', hair: '#252A32', rune: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ironjaw_clan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_orc_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matRune = makeMat('mat_orc_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const clanEmblemMat = makeCanvasDecal('decal_orc_clan', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8DEC8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.22, Math.PI, 0);
        ctx.lineTo(w * 0.68, h * 0.64);
        ctx.lineTo(w * 0.32, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.43);
        ctx.lineTo(w * 0.46, h * 0.48);
        ctx.lineTo(w * 0.39, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.64, h * 0.43);
        ctx.lineTo(w * 0.54, h * 0.48);
        ctx.lineTo(w * 0.61, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#E8DEC8';
        ctx.lineWidth = w * 0.07;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.66);
        ctx.quadraticCurveTo(w * 0.24, h * 0.56, w * 0.27, h * 0.42);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.66, h * 0.66);
        ctx.quadraticCurveTo(w * 0.76, h * 0.56, w * 0.73, h * 0.42);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironjaw_clan;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_iron) matByName.mat_orc_iron.color.set(p.iron);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_rune) {
            matByName.mat_orc_rune.color.set(r);
            setDayEmissive(matByName.mat_orc_rune, r, 0.22);
            setNightEmissive(matByName.mat_orc_rune, r, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const harnessGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.012 * S, thickness: 0.014 * S, openFrontDeg: 44, lapelFlare: 0.012 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_harness', harnessGeo, matLeather)));
    harnessGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('orc_chest_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestCenterPos[1]), chestCenterPos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const coreRingGeo = makeLatheProfile([[0, -0.010 * S], [0.036 * S, -0.010 * S], [0.042 * S, 0.004 * S], [0.028 * S, 0.014 * S], [0, 0.014 * S]], 12);
    const coreRing = makeMesh('chest_rune_bezel', coreRingGeo, matIron);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();
    const coreGemGeo = makeRoundedBox(0.036 * S, 0.046 * S, 0.022 * S, 0.009 * S, 2, 2.2);
    const coreGem = markNamedPart(makeMesh('chest_rune_core', coreGemGeo, matRune, false));
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, sgn * 0.55, 0.003 * S);
        const rivetGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.014 * S, 8);
        const rivet = makeMesh(`chest_rivet_${side}`, rivetGeo, matBone);
        rivet.position.set(rPos[0], trunk.toUpperTorsoY(rPos[1]), rPos[2]);
        rivet.rotation.set(Math.PI * 0.5, 0, -sgn * 0.55);
        trunk.upperTorsoHost.add(rivet);
        rivetGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.048 * S, 0.148 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([[0, -0.012 * S], [0.056 * S, -0.012 * S], [0.058 * S, 0.010 * S], [0.052 * S, 0.014 * S], [0, 0.014 * S]], 16);
    const buckleMesh = markNamedPart(makeMesh('belt_buckle_plate', buckleGeo, matIron));
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_emblem_decal', buckleMesh, clanEmblemMat, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const studPos = torsoSpec.evalOuterSurfaceAt(0.098 * S, sgn * 0.62, 0.003 * S);
        const studGeo = new THREE.CylinderGeometry(0.012 * S, 0.015 * S, 0.016 * S, 8);
        const stud = makeMesh(`belt_stud_${side}`, studGeo, matIron);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -sgn * 0.62);
        trunk.torsoPivot.add(stud);
        studGeo.dispose();
    }

    const frontTabardGeo = makeSubdividedSheet(0.16 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.12, curveZ: 0.025 * S, wrapCurvX: 0.9, centered: false
    });
    const frontTabard = markNamedPart(makeMesh('front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, 0.055 * S, hipSlice.rz + 0.028 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const rearTassetGeo = makeSubdividedSheet(0.18 * S, 0.22 * S, 0.016 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.08, curveZ: -0.028 * S, wrapCurvX: -0.9, centered: false
    });
    const rearTasset = markNamedPart(makeMesh('rear_tasset', rearTassetGeo, matLeather));
    rearTasset.position.set(0, 0.055 * S, -(hipSlice.rz + 0.026 * S));
    trunk.hipsPivot.add(rearTasset);
    rearTassetGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.92, 0.04 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.05 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S }
    );
    const bandolierMesh = markNamedPart(makeMesh('orc_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const az = (0.48 - u * 0.95);
        const yS = L.torsoH * (0.82 - u * 0.56);
        const pTooth = torsoSpec.evalOuterSurfaceAt(yS, az, 0.018 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, -0.022 * S, 0.014 * S], [0.004 * S, -0.042 * S, 0.008 * S]], [0.010 * S, 0.007 * S, 0.002 * S], 6, 8);
        const fang = makeMesh(`bandolier_fang_${i}`, fangGeo, matBone);
        fang.position.set(pTooth[0], pTooth[1], pTooth[2]);
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0] - 0.018 * S, pouchPos[1] - 0.01 * S, pouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matIron);
    pouchClasp.position.set(-0.028 * S, 0.012 * S, 0);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPlateZ = -(L.torsoD * 0.5 + 0.024 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * buildWidth, 0.24 * S, 0.036 * S, 0.012 * S, 2, 2.4, 1.12), 0.12);
    const backPlate = markNamedPart(makeMesh('back_war_plate', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPlateZ);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backBossGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.034 * S, 0.024 * S], [0.012 * S, 0.044 * S], [0, 0.048 * S]], 10);
    const backBoss = makeMesh('back_plate_boss', backBossGeo, matIron);
    backBoss.rotation.x = -Math.PI * 0.5;
    backBoss.position.set(0, 0.01 * S, -0.014 * S);
    backPlate.add(backBoss);
    backBossGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskPts = [[sgn * 0.045 * S, 0.04 * S, -0.008 * S], [sgn * 0.105 * S, 0.095 * S, -0.038 * S], [sgn * 0.135 * S, 0.155 * S, -0.022 * S]];
        const tGeo = makeTaperedTube(tuskPts, [0.018 * S, 0.012 * S, 0.003 * S], 8, 8);
        backPlate.add(makeMesh(`back_trophy_horn_${side}`, tGeo, matBone));
        tGeo.dispose();
    }

    const pennantGeo = makeSubdividedSheet(0.11 * S, 0.26 * S, 0.010 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: -0.035 * S, centered: false
    });
    const backPennant = makeMesh('back_war_pennant', pennantGeo, matCloth);
    backPennant.position.set(0, -0.09 * S, -0.020 * S);
    backPlate.add(backPennant);
    pennantGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.074 * S, trunk.toUpperTorsoY(L.torsoH - 0.002 * S), Math.cos(a) * 0.072 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('neck_iron_collar', collarGeo, matIron));
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: runeHex, pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const bInner = evalVinylHeadPoint(L.headH, sgn * 8, 9, 0.008 * S);
        const bOuter = evalVinylHeadPoint(L.headH, sgn * 34, 15, 0.006 * S);
        const browGeo = makeTaperedTube([
            [bInner[0], bInner[1] + headCenterY, bInner[2]],
            [(bInner[0] + bOuter[0]) * 0.5, (bInner[1] + bOuter[1]) * 0.5 + headCenterY + 0.006 * S, (bInner[2] + bOuter[2]) * 0.5 + 0.008 * S],
            [bOuter[0], bOuter[1] + headCenterY, bOuter[2]]
        ], [0.015 * S, 0.018 * S, 0.010 * S], 8, 8);
        trunk.headPivot.add(makeMesh(`brow_ridge_${side}`, browGeo, matSkin));
        browGeo.dispose();

        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + headCenterY, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.052 * S, 0.014 * S, -0.018 * S],
            [sgn * 0.098 * S, 0.036 * S, -0.036 * S]
        ], [0.024 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
            const earRing = makeMesh('ear_ring_l', ringGeo, matIron);
            earRing.position.set(0.048 * S, -0.008 * S, -0.014 * S);
            earRing.rotation.y = Math.PI * 0.35;
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    if (headgearStyle === 'war_mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matIron });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);
    } else if (headgearStyle === 'topknot_crest') {
        const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBone });
        hair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hair.group);
    } else {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 56, crownRidge: 0.018 * S, browOverhang: 0.014 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 68, 36, 0.010 * S);
            const isNotched = side === 'l';
            const hornPts = isNotched
                ? [[hBase[0], hBase[1] + headCenterY, hBase[2]], [hBase[0] + sgn * 0.068 * S, hBase[1] + headCenterY + 0.042 * S, hBase[2] + 0.018 * S], [hBase[0] + sgn * 0.086 * S, hBase[1] + headCenterY + 0.082 * S, hBase[2] + 0.026 * S]]
                : [[hBase[0], hBase[1] + headCenterY, hBase[2]], [hBase[0] + sgn * 0.075 * S, hBase[1] + headCenterY + 0.048 * S, hBase[2] + 0.022 * S], [hBase[0] + sgn * 0.095 * S, hBase[1] + headCenterY + 0.128 * S, hBase[2] + 0.044 * S]];
            const hornRadii = isNotched ? [0.024 * S, 0.017 * S, 0.011 * S] : [0.024 * S, 0.016 * S, 0.004 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 10, 8);
            trunk.headPivot.add(makeMesh(`helm_horn_${side}`, hornGeo, matBone));
            hornGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepGeo, matIron));
        bicepGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const studGeo = new THREE.CylinderGeometry(0.008 * S, 0.011 * S, 0.018 * S, 8);
            const stud = makeMesh(`bracer_spike_${side}_${k}`, studGeo, matIron);
            stud.position.set(sgn * 0.062 * S, -L.lowerArmLen * (0.36 + k * 0.28), 0.012 * S);
            stud.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const tierBoost = pauldronsTier === 3 && side === 'l' ? 1.24 : (0.88 + pauldronsTier * 0.12);
            const pW = 0.135 * S * tierBoost;
            const pH = 0.145 * S * tierBoost;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = pauldronsTier === 3 ? 2 : 1;
            for (let sp = 0; sp < spikeCount; sp++) {
                const spGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.035 * S], [0.002 * S, 0.068 * S], [0, 0.070 * S]], 8);
                const spMesh = makeMesh(`pauldron_spike_${side}_${sp}`, spGeo, matBone);
                spMesh.position.set(sgn * (pW * (0.28 + sp * 0.24)), 0.048 * S - sp * 0.012 * S, (sp - 0.5) * 0.024 * S);
                spMesh.rotation.z = -sgn * (0.36 + sp * 0.26);
                pPivot.add(spMesh);
                spGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.032 * S, 0.014 * S, 2, 2.3), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -L.upperLegLen * 0.94, 0.058 * S);
        leg.upperAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matIron }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.036 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, -0.02 * S], [0.22, 0, -0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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