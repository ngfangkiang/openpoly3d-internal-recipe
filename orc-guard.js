// Asset: orc_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy Orc Fortress Guard (vinyl_chibi · biped_humanoid · orc_monster)
// Features: Tusked jaw, slit eyes, articulated ears & pauldrons, interchangeable war helm/mohawk

export const meta = {
    id: 'orc_guard',
    name: 'Orc Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_guard'],
    sceneTags: ['character', 'orc', 'guard', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_clan', options: ['iron_clan', 'blood_bastion', 'obsidian_watch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_helm', options: ['iron_helm', 'war_mohawk', 'horned_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Clan Guard', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'iron_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Scout Orc', values: { colorway: 'iron_clan', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'war_mohawk', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Bastion Warlord', values: { colorway: 'blood_bastion', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Night Watch', values: { colorway: 'obsidian_watch', accentColor: '#FF5E2B', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clan Berserker', values: { colorway: 'blood_bastion', accentColor: '#FFB020', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'war_mohawk', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orc_cleaver_axe', 'iron_spike_buckler', 'fortress_watch_brazier', 'orc_barricade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_clan', 'blood_bastion', 'obsidian_watch'], 'iron_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['iron_helm', 'war_mohawk', 'horned_helm'], 'iron_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_clan: { skin: '#5D8249', cloth: '#7C332C', leather: '#4D3322', metal: '#5A6370', brass: '#C9963E', hair: '#252932', bone: '#E6DBC4', emissive: '#FF9E2C' },
        blood_bastion: { skin: '#6B7E42', cloth: '#9E2A2B', leather: '#3E281B', metal: '#464C56', brass: '#D4A24C', hair: '#35231D', bone: '#EADEC7', emissive: '#FF4D2E' },
        obsidian_watch: { skin: '#4D6E55', cloth: '#2E3548', leather: '#2B2422', metal: '#3A414A', brass: '#9FAAB8', hair: '#222630', bone: '#DDD6C8', emissive: '#FF5E2B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_clan;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_orc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone' });
    const matEmissive = makeMat('mat_orc_emissive', 'emissive_core', {
        color: emissiveHex, roughness: 0.14, metalness: 0.12,
        emissive: emissiveHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: emissiveHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emissiveHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('decal_orc_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#2A2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx + rad * 0.44, cy + rad * 0.36);
        ctx.lineTo(cx - rad * 0.44, cy + rad * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.08;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.46, cy + rad * 0.32);
        ctx.quadraticCurveTo(cx - rad * 0.56, cy - rad * 0.18, cx - rad * 0.16, cy - rad * 0.48);
        ctx.moveTo(cx + rad * 0.46, cy + rad * 0.32);
        ctx.quadraticCurveTo(cx + rad * 0.56, cy - rad * 0.18, cx + rad * 0.16, cy - rad * 0.48);
        ctx.stroke();
        ctx.fillStyle = emissiveHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.04, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.30, nightEmissive: emissiveHex, nightEmissiveIntensity: 0.35, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_clan;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_metal) matByName.mat_orc_metal.color.set(p.metal);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_emissive) {
            matByName.mat_orc_emissive.color.set(g);
            setDayEmissive(matByName.mat_orc_emissive, g, 0.28);
            setNightEmissive(matByName.mat_orc_emissive, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.09,
        hipFlare: 0.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.022 * S }), 0.14);
    const cuirassMesh = markNamedPart(makeMesh('orc_cuirass', cuirassGeo, matMetal));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.155 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.005 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.074 * S, 0.028 * S, 0.010 * S, 2, 2.5), 0.14);
    const buckleMesh = markNamedPart(makeMesh('orc_belt_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.5);
    const buckleGem = makeMesh('orc_buckle_core', buckleGemGeo, matEmissive, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const rMedallion = 0.056 * S;
    const chestBossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestBossGeo = makeLatheProfile([
        [0, 0],
        [rMedallion * 1.06, 0],
        [rMedallion * 1.06, 0.012 * S],
        [rMedallion * 0.94, 0.020 * S],
        [0, 0.020 * S]
    ], 18);
    const chestBoss = markNamedPart(makeMesh('orc_chest_boss', chestBossGeo, matBrass));
    chestBoss.rotation.x = Math.PI * 0.5;
    chestBoss.position.set(chestBossPos[0], trunk.toUpperTorsoY(chestBossPos[1]), chestBossPos[2]);
    trunk.upperTorsoHost.add(chestBoss);
    chestBossGeo.dispose();

    mountSurfaceDecal('orc_crest_decal', chestBoss, matClanDecal, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: trunk.upperTorsoHost
    });

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.012 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.018 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.42, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.050 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('orc_belt_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.42;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.004 * S, 2, 2.5);
    const pouchClasp = makeMesh('orc_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(0, 0.008 * S, 0.024 * S);
    pouchMesh.add(pouchClasp);
    pouchClaspGeo.dispose();

    const hipRingPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, -Math.PI * 0.44, 0.012 * S);
    const hipRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16);
    const hipRing = makeMesh('orc_hip_ring_r', hipRingGeo, matMetal);
    hipRing.position.set(hipRingPos[0], hipRingPos[1], hipRingPos[2]);
    hipRing.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(hipRing);
    hipRingGeo.dispose();

    const frontTassetGeo = makeSubdividedSheet(0.14 * S, 0.16 * S, 0.016 * S, { centered: false, wrapCurvX: 1.0, curveZ: 0.022 * S, bottomWidthRatio: 1.15 });
    const frontTasset = makeMesh('orc_tasset_front', frontTassetGeo, matCloth);
    frontTasset.position.set(0, 0.048 * S, pelvisD * 0.5 + 0.010 * S);
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const backTassetGeo = makeSubdividedSheet(0.18 * S, 0.18 * S, 0.016 * S, { centered: false, wrapCurvX: -0.9, curveZ: -0.028 * S, bottomWidthRatio: 1.2 });
    const backTasset = makeMesh('orc_tasset_back', backTassetGeo, matCloth);
    backTasset.position.set(0, 0.048 * S, -(pelvisD * 0.5 + 0.012 * S));
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const dorsalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * buildWidth, 0.17 * S, 0.032 * S, 0.010 * S, 2, 2.3), 0.14);
    const dorsalPlate = markNamedPart(makeMesh('orc_dorsal_plate', dorsalPlateGeo, matMetal));
    dorsalPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(dorsalPlate);
    dorsalPlateGeo.dispose();

    const dorsalBarGeo = makeRoundedBox(0.20 * S * buildWidth, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const dorsalBar = makeMesh('orc_dorsal_strap_bar', dorsalBarGeo, matBrass);
    dorsalBar.position.set(0, 0.045 * S, -0.014 * S);
    dorsalPlate.add(dorsalBar);
    dorsalBarGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backPlatePos[1] - 0.025 * S), backPlatePos[2] - 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreBezelGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    corePivot.add(makeMesh('orc_ward_bezel', coreBezelGeo, matBrass));
    coreBezelGeo.dispose();
    const coreStoneGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.024 * S, 0.006 * S, 2, 2.5);
    corePivot.add(makeMesh('orc_ward_core', coreStoneGeo, matEmissive, false));
    coreStoneGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
            const riv = makeMesh(`orc_dorsal_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivGeo, matBrass);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(sx * 0.052 * S * buildWidth, sy * 0.062 * S, -0.015 * S);
            dorsalPlate.add(riv);
            rivGeo.dispose();
        }
    }

    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.074 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [0.096 * S, 0],
        [0.104 * S, 0.024 * S],
        [0.088 * S, 0.052 * S],
        [0.072 * S, 0.052 * S],
        [0, 0.044 * S]
    ], 16);
    const gorget = markNamedPart(makeMesh('orc_gorget_collar', gorgetGeo, matMetal));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: emissiveHex,
            pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const browMeshes = [];
    for (const sgn of [-1, 1]) {
        const bPt = evalVinylHeadPoint(L.headH, sgn * 20, 11, 0.006 * S);
        const browGeo = makeRoundedBox(0.066 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.4);
        const brow = makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        brow.position.set(bPt[0], bPt[1] + L.headH * 0.46, bPt[2]);
        brow.rotation.set(0.12, sgn * 0.24, -sgn * 0.28);
        trunk.headPivot.add(brow);
        browMeshes.push({ mesh: brow, partRole: sgn > 0 ? 'brow_l' : 'brow_r' });
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', extraFeatureMeshes: browMeshes }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eAnchor = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [eAnchor[0], eAnchor[1] + L.headH * 0.46, eAnchor[2]], {
            role: 'ear_wiggle', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-15, 15] }
        });
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.048 * S, 0.016 * S, -0.018 * S], [sgn * 0.098 * S, 0.036 * S, -0.042 * S]],
            [0.028 * S, 0.020 * S, 0.005 * S],
            8, 10,
            { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }
        );
        earPivot.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const earRing = makeMesh('orc_ear_ring_l', ringGeo, matBrass);
            earRing.position.set(0.052 * S, 0.004 * S, -0.016 * S);
            earRing.rotation.set(0.25, 0.4, 0);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    const wearingHelm = headgearStyle === 'iron_helm' || headgearStyle === 'horned_helm';
    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, {
        underHelmet: wearingHelm,
        hasTail: true,
        claspMat: matBrass
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (wearingHelm) {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.09,
            sideExpand: 1.07,
            backExpand: 1.08,
            wallThick: 0.022 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            cheekDropDeg: 18,
            napeDropDeg: 26,
            browPeak: 0.024 * S,
            browOverhang: 0.018 * S,
            crownRidge: 0.018 * S,
            chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('orc_iron_helm', helmGeo, matMetal));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browAnchor = evalVinylHeadPoint(L.headH, 0, 26, 0.022 * S);
        const nasalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.024 * S, 0.006 * S, 2, 2.3), 0.12);
        const nasalGuard = makeMesh('orc_helm_nasal', nasalGeo, matBrass);
        nasalGuard.position.set(0, browAnchor[1] + L.headH * 0.46 - 0.022 * S, browAnchor[2] + 0.006 * S);
        nasalGuard.rotation.x = -0.14;
        trunk.headPivot.add(nasalGuard);
        nasalGeo.dispose();

        for (const az of [-36, -18, 18, 36]) {
            const rv = evalVinylHeadPoint(L.headH, az, 27, 0.026 * S);
            const rGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
            const rMesh = makeMesh(`orc_helm_rivet_${az > 0 ? 'l' : 'r'}_${Math.abs(az)}`, rGeo, matBrass);
            rMesh.position.set(rv[0], rv[1] + L.headH * 0.46, rv[2]);
            trunk.headPivot.add(rMesh);
            rGeo.dispose();
        }

        if (headgearStyle === 'horned_helm') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const hBase = evalVinylHeadPoint(L.headH, sgn * 56, 44, 0.014 * S);
                const collarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.028 * S], [0, 0.028 * S]], 12);
                const collar = makeMesh(`orc_horn_collar_${side}`, collarGeo, matBrass);
                collar.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
                collar.rotation.z = -sgn * 0.85;
                trunk.headPivot.add(collar);
                collarGeo.dispose();

                const hornPts = side === 'l'
                    ? [[0, 0, 0], [0.068 * S, 0.028 * S, 0.018 * S], [0.118 * S, 0.088 * S, 0.038 * S], [0.106 * S, 0.156 * S, 0.048 * S]]
                    : [[0, 0, 0], [-0.062 * S, 0.024 * S, 0.016 * S], [-0.094 * S, 0.064 * S, 0.028 * S]];
                const hornRadii = side === 'l'
                    ? [0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S]
                    : [0.028 * S, 0.022 * S, 0.016 * S];
                const hornGeo = makeTaperedTube(hornPts, hornRadii, 10, 10);
                const hornMesh = markNamedPart(makeMesh(`orc_helm_horn_${side}`, hornGeo, matBone));
                hornMesh.position.set(hBase[0], hBase[1] + L.headH * 0.46, hBase[2]);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.072 * S,
            rJoint: 0.060 * S,
            rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.64, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`orc_armband_${side}`, bicepCuffGeo, matLeather));
        bicepCuffGeo.dispose();

        const bracerGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), 0.14);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`orc_bracer_${side}`, bracerGeo, matMetal)));
        bracerGeo.dispose();

        for (const frac of [0.38, 0.66]) {
            const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
            const stud = makeMesh(`orc_bracer_stud_${side}_${Math.round(frac * 100)}`, studGeo, matBrass);
            stud.position.set(sgn * 0.068 * S, -L.lowerArmLen * frac, 0.012 * S);
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.115 * S, 0.12 * S, 0.020 * S, 2.4 / (0.115 * S), 1.3 / (0.12 * S), { oval: 0.78 });
            const capMesh = makeMesh(`orc_shoulder_pad_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.040 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.138 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.155 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`orc_pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.82, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4);
            const rimMesh = makeMesh(`orc_pauldron_trim_${side}`, rimGeo, matBrass);
            rimMesh.position.set(sgn * (pW * 0.48), -0.018 * S, 0);
            rimMesh.rotation.z = -sgn * 0.44;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (side === 'l' || pauldronsTier >= 3) {
                const spikeCount = pauldronsTier >= 3 ? 2 : 1;
                for (let k = 0; k < spikeCount; k++) {
                    const zOff = spikeCount === 1 ? 0 : (k === 0 ? -0.032 * S : 0.032 * S);
                    const spikeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.032 * S], [0, 0.072 * S]], 10);
                    const spike = makeMesh(`orc_pauldron_spike_${side}_${k}`, spikeGeo, matBrass);
                    spike.position.set(sgn * (pW * 0.42), 0.036 * S, zOff);
                    spike.rotation.z = -sgn * 0.46;
                    pPivot.add(spike);
                    spikeGeo.dispose();
                }
            }
            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.82, 0.022 * S, 2.4 / Math.max(0.06, pW), 1.2 / Math.max(0.06, pH), { oval: 0.72 }), 0.12);
                const subMesh = makeMesh(`orc_pauldron_tier_${side}`, subGeo, matLeather);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                subMesh.position.set(sgn * (pW * 0.56), -0.036 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.078 * S,
            rJoint: 0.064 * S,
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

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.078 * S, 0.044 * S, 0.016 * S, 2, 2.3), 0.14);
        const kneeGuard = markNamedPart(makeMesh(`orc_knee_guard_${side}`, kneeGeo, matMetal));
        kneeGuard.position.set(0, -0.018 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, {
            leg,
            soleH: L.soleH,
            hasToeCap: true,
            hasBuckle: true,
            scale: S
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56 + 0.02 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.03 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, 0, 0.065 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_orc_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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