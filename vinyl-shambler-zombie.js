// Asset: vinyl_shambler_zombie | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi undead shambler with tattered open coat, cross-chest strap, salvage bio-pack, neck bolts & 3 headgear modes.
// Rig: biped_humanoid (lite_11 / standard_15), articulated jaw_pivot, coattail soft-skin chain, salvage pauldron hinges & energy core.

export const meta = {
    id: 'vinyl_shambler_zombie',
    name: 'Vinyl Shambler Zombie',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'undead', 'monster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_shambler', options: ['moss_shambler', 'crypt_ghoul', 'toxic_hazmat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'exposed_patch', options: ['exposed_patch', 'traffic_cone', 'cracked_hardhat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Shambler', values: { colorway: 'moss_shambler', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'exposed_patch', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Creeper', values: { colorway: 'crypt_ghoul', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'exposed_patch', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Scrap Brute', values: { colorway: 'toxic_hazmat', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'cracked_hardhat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Toxic Stalker', values: { colorway: 'toxic_hazmat', accentColor: '#7CFF3B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'exposed_patch', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Conehead Walker', values: { colorway: 'moss_shambler', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'traffic_cone', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rusty_pipe_club', 'tattered_hazard_backpack', 'graveyard_iron_lantern', 'abandoned_watch_shack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_shambler', 'crypt_ghoul', 'toxic_hazmat'], 'moss_shambler');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.22, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['exposed_patch', 'traffic_cone', 'cracked_hardhat'], 'exposed_patch');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_shambler: {
            skin: '#8FB07C', cloth: '#3F4D5E', leather: '#5A4636', metal: '#7C695B',
            hair: '#2C313A', bandage: '#E5DCC5', cone: '#E86A2C', lip: '#637A58',
            cavity: '#3A232B', tongue: '#8F4D5A', glow: '#8CFF3B'
        },
        crypt_ghoul: {
            skin: '#9A99B0', cloth: '#6B3544', leather: '#3A3642', metal: '#68717D',
            hair: '#262834', bandage: '#EAE3D2', cone: '#D48832', lip: '#6F6D85',
            cavity: '#2D1E2E', tongue: '#7C4B68', glow: '#00E5FF'
        },
        toxic_hazmat: {
            skin: '#9BB562', cloth: '#C48F2D', leather: '#363B42', metal: '#5C6570',
            hair: '#252A2E', bandage: '#E4DFCE', cone: '#F27D24', lip: '#6F8245',
            cavity: '#362624', tongue: '#8C4E4B', glow: '#7CFF3B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_shambler;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        packW: 0.21 * S,
        packH: 0.24 * S,
        packD: 0.11 * S
    });

    const matSkin = makeMat('mat_zombie_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02, weathering: 'subtle' });
    const matCloth = makeMat('mat_zombie_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matBandage = makeMat('mat_zombie_bandage', 'primary_surface', { color: pal.bandage, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_zombie_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle' });
    const matMetal = makeMat('mat_zombie_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, weathering: 'subtle' });
    const matHair = makeMat('mat_zombie_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matCone = makeMat('mat_zombie_headgear', 'primary_surface', { color: pal.cone, roughness: 0.36, metalness: 0.06 });
    const matLip = makeMat('mat_zombie_lip', 'organic_skin', { color: pal.lip, roughness: 0.52, metalness: 0.02 });
    const matCavity = makeMat('mat_zombie_cavity', 'organic_skin', { color: pal.cavity, roughness: 0.78, metalness: 0.0 });
    const matTongue = makeMat('mat_zombie_tongue', 'organic_skin', { color: pal.tongue, roughness: 0.42, metalness: 0.02 });
    const matGlass = makeMat('mat_zombie_glass', 'glass_clear', {
        color: '#A8E6CF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_zombie_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const stitchDecalMat = makeCanvasDecal('mat_zombie_stitch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(-0.22);
        ctx.strokeStyle = '#3A2A2E';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, 0);
        ctx.lineTo(w * 0.34, 0);
        ctx.stroke();
        ctx.strokeStyle = '#E5DCC5';
        ctx.lineWidth = w * 0.036;
        for (let i = -2; i <= 2; i++) {
            const x = i * w * 0.13;
            ctx.beginPath();
            ctx.moveTo(x, -h * 0.15);
            ctx.lineTo(x + w * 0.03, h * 0.15);
            ctx.stroke();
        }
        ctx.restore();
    }, { size: 256, transparent: true, roughness: 0.65 });

    const hazardDecalMat = makeCanvasDecal('mat_zombie_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#E8A838';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.78, h * 0.72);
        ctx.lineTo(w * 0.22, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#242830';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.56, w * 0.38);
    }, { size: 256, transparent: false, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_shambler;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zombie_skin) matByName.mat_zombie_skin.color.set(p.skin);
        if (matByName.mat_zombie_cloth) matByName.mat_zombie_cloth.color.set(p.cloth);
        if (matByName.mat_zombie_bandage) matByName.mat_zombie_bandage.color.set(p.bandage);
        if (matByName.mat_zombie_leather) matByName.mat_zombie_leather.color.set(p.leather);
        if (matByName.mat_zombie_metal) matByName.mat_zombie_metal.color.set(p.metal);
        if (matByName.mat_zombie_hair) matByName.mat_zombie_hair.color.set(p.hair);
        if (matByName.mat_zombie_headgear) matByName.mat_zombie_headgear.color.set(p.cone);
        if (matByName.mat_zombie_lip) matByName.mat_zombie_lip.color.set(p.lip);
        if (matByName.mat_zombie_glow) {
            matByName.mat_zombie_glow.color.set(g);
            setDayEmissive(matByName.mat_zombie_glow, g, 0.30);
            setNightEmissive(matByName.mat_zombie_glow, g, 1.35);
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

    const torsoMesh = markNamedPart(makeMesh('zombie_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const chestBandageGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.72, {
        clearance: 0.008 * S, thickness: 0.010 * S, isTrimBand: true
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandage_wrap', chestBandageGeo, matBandage)));
    chestBandageGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.93, {
        openFrontDeg: 44, clearance: 0.016 * S, thickness: 0.018 * S, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tattered_coat', coatGeo, matCloth)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('zombie_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('salvage_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.06, 0.024 * S);
    const badgeGeo = makeRoundedBox(0.064 * S, 0.058 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const badgeMesh = makeMesh('chest_id_badge', badgeGeo, matMetal);
    badgeMesh.position.set(badgePos[0], badgePos[1], badgePos[2]);
    badgeMesh.rotation.z = -0.14;
    trunk.torsoPivot.add(badgeMesh);
    badgeGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.38, 0.026 * S);
    const pouchBodyGeo = makeRoundedBox(0.078 * S, 0.092 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('side_pouch_l', pouchBodyGeo, matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchBody.rotation.y = Math.PI * 0.44;
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.082 * S, 0.036 * S, 0.060 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('side_pouch_flap', pouchFlapGeo, matCloth);
    pouchFlap.position.set(0, 0.034 * S, 0.004 * S);
    pouchBody.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('side_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(0, 0.016 * S, 0.032 * S);
    pouchBody.add(pouchClasp);
    pouchClaspGeo.dispose();

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.04 * S, -(hipSlice.rz + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 38], z: [-16, 16] }
    });
    const coattailGeo = makeSubdividedSheet(L.torsoW * 0.84, 0.25 * S, 0.014 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.18,
        curveZ: -0.042 * S, wrapCurvX: 1.35, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('tattered_coattail', coattailGeo, matCloth, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.bones.forEach((b, idx) => {
        if (idx > 0) registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 42], z: [-18, 18] } });
    });
    coattailGeo.dispose();

    const collarProfile = [
        [0, -0.018 * S], [0.068 * S, -0.018 * S], [0.086 * S, 0.006 * S],
        [0.092 * S, 0.036 * S], [0.072 * S, 0.040 * S], [0.060 * S, 0.010 * S], [0, 0.010 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 16);
    const collarMesh = makeMesh('coat_collar', collarGeo, matCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const backPackZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const backPackY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4), 0.08);
    const packMesh = markNamedPart(makeMesh('back_salvage_pack', packGeo, matLeather));
    packMesh.position.set(0, backPackY, backPackZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    mountSurfaceDecal('back_hazard_decal', packMesh, hazardDecalMat, [L.packW * 0.52, L.packW * 0.52], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.032 * S, -0.01 * S]
    });

    for (const sgn of [-1, 1]) {
        const bracketGeo = makeRoundedBox(0.024 * S, L.packH * 0.96, L.packD + 0.014 * S, 0.006 * S, 2, 2.4);
        const bracket = makeMesh(`pack_strap_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
        bracket.position.set(sgn * (L.packW * 0.32), 0, 0);
        packMesh.add(bracket);
        bracketGeo.dispose();
    }

    const rVial = 0.034 * S;
    const vialH = 0.18 * S;
    const vialX = L.packW * 0.36;
    const vialZ = -L.packD * 0.34;
    const vialCapProfile = [[0, 0], [rVial * 1.18, 0], [rVial * 1.18, 0.024 * S], [rVial * 0.92, 0.032 * S], [0, 0.032 * S]];
    const capGeo = makeLatheProfile(vialCapProfile, 12);
    const vialBotCap = makeMesh('vial_cap_bot', capGeo, matMetal);
    vialBotCap.position.set(vialX, -vialH * 0.5 - 0.01 * S, vialZ);
    packMesh.add(vialBotCap);
    const vialTopCap = makeMesh('vial_cap_top', capGeo, matMetal);
    vialTopCap.position.set(vialX, vialH * 0.5 + 0.01 * S, vialZ);
    vialTopCap.rotation.x = Math.PI;
    packMesh.add(vialTopCap);
    capGeo.dispose();

    const vialTubeGeo = new THREE.CylinderGeometry(rVial, rVial, vialH, 12);
    const vialTube = makeMesh('vial_glass_tube', vialTubeGeo, matGlass, false);
    vialTube.position.set(vialX, 0, vialZ);
    packMesh.add(vialTube);
    vialTubeGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [vialX, backPackY, backPackZ + vialZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, vialH * 0.82, 10);
    corePivot.add(markNamedPart(makeMesh('vial_serum_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rBolt = 0.014 * S;
    const boltProfile = [
        [0, 0], [rBolt * 0.62, 0], [rBolt * 0.62, 0.032 * S],
        [rBolt * 1.15, 0.032 * S], [rBolt * 1.15, 0.052 * S], [0, 0.052 * S]
    ];
    const boltGeo = makeLatheProfile(boltProfile, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bolt = makeMesh(`neck_bolt_${side}`, boltGeo, matMetal);
        bolt.position.set(sgn * 0.044 * S, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        trunk.upperTorsoHost.add(bolt);
    }
    boltGeo.dispose();

    const headMesh = markNamedPart(makeMesh('zombie_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRadius = side === 'l' ? rEye * 1.08 : rEye * 0.94;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: eyeRadius, irisColor: glowHex, scleraColor: '#DCE2C8',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -eyeRadius * 0.22
        });
    }

    mountSurfaceDecal('forehead_stitch_decal', headMesh, stitchDecalMat, [0.11 * S, 0.06 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.052 * S, 0.088 * S], conformToSurface: 'auto', parent: trunk.headPivot
    });

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matLip, nose: matSkin, oralCavity: matCavity, teeth: matBandage, tongue: matTongue
    }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'feral_snout' ? 'broad_veteran' : 'broad_veteran',
        mouthStyle: 'tusked_jaw'
    });

    const underHelmet = headgearStyle !== 'exposed_patch';
    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: !underHelmet, underHelmet, hairOcclusion: underHelmet ? 'flatten_crown' : 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'exposed_patch') {
        const patchPt = evalVinylHeadPoint(L.headH, 34, 58, 0.005 * S);
        const patchGroup = makeOffsetGroup(trunk.headPivot, 'cranial_patch_offset', [0.22, 0.42, -0.34], [patchPt[0], patchPt[1] + L.headH * 0.46, patchPt[2]]);
        const patchBaseGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.068 * S, 0.009 * S, 2, 2.4);
        patchGroup.add(markNamedPart(makeMesh('cranial_bandage_pad', patchBaseGeo, matBandage)));
        patchBaseGeo.dispose();

        const stripGeo = makeRoundedBox(0.115 * S, 0.010 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const stripA = makeMesh('cranial_bandage_strip_a', stripGeo, matBandage);
        stripA.position.set(0, 0.010 * S, 0);
        stripA.rotation.y = 0.55;
        patchGroup.add(stripA);
        const stripB = makeMesh('cranial_bandage_strip_b', stripGeo, matBandage);
        stripB.position.set(0, 0.012 * S, 0);
        stripB.rotation.y = -0.55;
        patchGroup.add(stripB);
        stripGeo.dispose();
    } else if (headgearStyle === 'traffic_cone') {
        const coneGroup = makeOffsetGroup(trunk.headPivot, 'traffic_cone_offset', [-0.14, 0.14, -0.18], [0.016 * S, L.headH * 0.87, -0.01 * S]);
        const coneBaseGeo = makeRoundedBox(0.32 * S, 0.036 * S, 0.32 * S, 0.014 * S, 2, 2.4);
        coneGroup.add(markNamedPart(makeMesh('traffic_cone_base', coneBaseGeo, matCone)));
        coneBaseGeo.dispose();

        const coneProfile = [
            [0, 0.012 * S], [0.125 * S, 0.012 * S], [0.108 * S, 0.095 * S],
            [0.066 * S, 0.24 * S], [0.034 * S, 0.34 * S], [0.022 * S, 0.36 * S], [0, 0.36 * S]
        ];
        const coneBodyGeo = makeLatheProfile(coneProfile, 16);
        coneGroup.add(markNamedPart(makeMesh('traffic_cone_body', coneBodyGeo, matCone)));
        coneBodyGeo.dispose();

        const stripeProfile = [
            [0, 0.145 * S], [0.094 * S, 0.145 * S], [0.075 * S, 0.215 * S], [0, 0.215 * S]
        ];
        const stripeGeo = makeLatheProfile(stripeProfile, 16);
        coneGroup.add(makeMesh('traffic_cone_stripe', stripeGeo, matBandage));
        stripeGeo.dispose();
    } else if (headgearStyle === 'cracked_hardhat') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.07, brimWidth: 0.046 * S, crownRidge: 0.018 * S, wallThick: 0.016 * S
        });
        const helmMesh = markNamedPart(makeMesh('zombie_hardhat', helmGeo, matCone));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 0, 44, 0.034 * S);
        const lampHousingGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.042 * S, 0.010 * S, 2, 2.4);
        const lampHousing = makeMesh('hardhat_lamp_housing', lampHousingGeo, matMetal);
        lampHousing.position.set(lampPt[0], lampPt[1] + L.headH * 0.46, lampPt[2]);
        lampHousing.rotation.x = -0.25;
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.012 * S, 12);
        const lampLens = makeMesh('hardhat_lamp_lens', lampLensGeo, matGlow, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(0, 0, 0.020 * S);
        lampHousing.add(lampLens);
        lampLensGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 19, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.08, yEndFrac: side === 'l' ? 0.78 : 0.62,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S
        });
        arm.upperAttachFrame.add(makeMesh(`torn_sleeve_${side}`, sleeveGeo, matCloth));
        sleeveGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.80,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`forearm_wrap_${side}`, cuffGeo, side === 'l' ? matBandage : matLeather));
        cuffGeo.dispose();

        if (side === 'r') {
            const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
            for (const ry of [-0.07 * S, -0.13 * S]) {
                const rivet = makeMesh(`wrist_rivet_${ry < -0.1 * S ? 'b' : 'a'}`, rivetGeo, matMetal);
                rivet.rotation.z = Math.PI * 0.5;
                rivet.position.set(-0.052 * S, ry, 0.012 * S);
                arm.lowerAttachFrame.add(rivet);
            }
            rivetGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasSidePauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasSidePauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`scrap_pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
            for (const bz of [-0.028 * S, 0.028 * S]) {
                const stud = makeMesh(`pauldron_bolt_${side}_${bz > 0 ? 'f' : 'b'}`, studGeo, matCone);
                stud.position.set(sgn * (pW * 0.42), 0.036 * S, bz);
                stud.rotation.z = -sgn * 0.38;
                pPivot.add(stud);
            }
            studGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const pantGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: side === 'r' ? 0.88 : 0.72,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.015 * S
        });
        leg.upperAttachFrame.add(makeMesh(`torn_pant_${side}`, pantGeo, matLeather));
        pantGeo.dispose();

        if (side === 'l') {
            const shinWrapGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.54,
                clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
            });
            leg.lowerAttachFrame.add(makeMesh('shin_bandage_l', shinWrapGeo, matBandage));
            shinWrapGeo.dispose();
        } else {
            const kneePadGeo = makeRoundedBox(0.086 * S, 0.082 * S, 0.032 * S, 0.014 * S, 2, 2.4);
            const kneePad = makeMesh('knee_scrap_pad_r', kneePadGeo, matMetal);
            kneePad.position.set(0, -0.028 * S, 0.056 * S);
            leg.lowerAttachFrame.add(kneePad);
            kneePadGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.01 * S, 0.14 * S], [0, 0, 0], {
            accepts: ['vfx_breath']
        });
    }

    addAutoCollider(animGroup, { name: 'col_zombie_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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