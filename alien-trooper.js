// Asset: alien_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Alien Trooper (vinyl_chibi · biped_humanoid · 3 headgear silhouettes + dorsal exo-thruster pack)
export const meta = {
    id: 'alien_trooper',
    name: 'Alien Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'alien', 'scifi', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xeno_vanguard', options: ['xeno_vanguard', 'nebula_recon', 'void_commander'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_helm', options: ['tactical_helm', 'eva_dome', 'open_combat'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xeno Vanguard', values: { colorway: 'xeno_vanguard', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recon', values: { colorway: 'nebula_recon', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'open_combat', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Exosuit', values: { colorway: 'void_commander', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'eva_dome', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bio-Pulse Ops', values: { colorway: 'void_commander', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'tactical_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Orbital Drop', values: { colorway: 'nebula_recon', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'eva_dome', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_plasma_carbine', 'exo_jetpack_wing', 'xeno_energy_cell', 'alien_outpost_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xeno_vanguard', 'nebula_recon', 'void_commander'], 'xeno_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_helm', 'eva_dome', 'open_combat'], 'tactical_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        xeno_vanguard: { armor: '#D8E2EC', undersuit: '#2A3342', trim: '#3B8C5A', metal: '#8B9BB0', skin: '#7EC8A4', visor: '#1C2838', glass: '#8FD3F4', core: '#00E5FF' },
        nebula_recon: { armor: '#4A5B7C', undersuit: '#222836', trim: '#C93B4B', metal: '#D4A24C', skin: '#9BB4DE', visor: '#1E2433', glass: '#A2D9FF', core: '#FF9E2C' },
        void_commander: { armor: '#2E3442', undersuit: '#1B1F2A', trim: '#6A4C93', metal: '#B8C4D0', skin: '#6EA8A1', visor: '#151922', glass: '#9CE5FF', core: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.xeno_vanguard;
    const coreHex = resolveHex(accentColor, pal.core);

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
        packW: 0.23 * S * Math.min(1.12, buildWidth),
        packH: 0.26 * S,
        packD: 0.11 * S
    });

    const matArmor = makeMat('mat_trooper_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines' });
    const matUndersuit = makeMat('mat_trooper_undersuit', 'cloth_accent', { color: pal.undersuit, roughness: 0.86, metalness: 0.04, microKind: 'carbon_weave' });
    const matTrim = makeMat('mat_trooper_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_trooper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matSkin = makeMat('mat_trooper_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matVisor = makeMat('mat_trooper_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.75, hdrClearcoat: 0.85 });
    const matGlass = makeMat('mat_trooper_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_trooper_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.75, 1.25] });

    const decalEmblem = makeCanvasDecal('mat_trooper_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2634';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6EEF8';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.64);
        ctx.lineTo(w * 0.5, h * 0.52);
        ctx.lineTo(w * 0.28, h * 0.64);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = coreHex;
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('X-09', w * 0.5, h * 0.77, w * 0.54);
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xeno_vanguard;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_trooper_armor) matByName.mat_trooper_armor.color.set(p.armor);
        if (matByName.mat_trooper_undersuit) matByName.mat_trooper_undersuit.color.set(p.undersuit);
        if (matByName.mat_trooper_trim) matByName.mat_trooper_trim.color.set(p.trim);
        if (matByName.mat_trooper_metal) matByName.mat_trooper_metal.color.set(p.metal);
        if (matByName.mat_trooper_skin) matByName.mat_trooper_skin.color.set(p.skin);
        if (matByName.mat_trooper_visor) matByName.mat_trooper_visor.color.set(p.visor);
        if (matByName.mat_trooper_glass) matByName.mat_trooper_glass.color.set(p.glass);
        if (matByName.mat_trooper_core) {
            matByName.mat_trooper_core.color.set(c);
            setDayEmissive(matByName.mat_trooper_core, c, 0.42);
            setNightEmissive(matByName.mat_trooper_core, c, 1.55);
        }
        if (matByName.mat_trooper_emblem) {
            setDayEmissive(matByName.mat_trooper_emblem, c, 0.12);
            setNightEmissive(matByName.mat_trooper_emblem, c, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUndersuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipCodpiece = makeMesh('hip_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.055 * S, 0.018 * S, 2, 2.4, 0.72), 0.10), matArmor);
    hipCodpiece.position.set(0, 0.025 * S, Math.max(hipSlice.rz, 0.10 * S) - 0.008 * S);
    trunk.hipsPivot.add(hipCodpiece);

    const torsoMesh = markNamedPart(makeMesh('trooper_torso', torsoSpec.makeTorsoGeo(), matUndersuit));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('trooper_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trooper_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleMesh = makeMesh('trooper_belt_buckle', makeRoundedBox(0.064 * S, 0.050 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.010 * S);
    const hipPouch = markNamedPart(makeMesh('hip_med_pouch_l', makeRoundedBox(0.056 * S, 0.092 * S, 0.072 * S, 0.014 * S, 2, 2.3), matTrim));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.004 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(hipPouchPos[0] + 0.026 * S, hipPouchPos[1] + 0.014 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.44, L.torsoH * 0.14, 0],
        { mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matTrim));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const yCell = L.torsoH * (0.64 - i * 0.14);
        const angCell = 0.42 - i * 0.24;
        const cPos = torsoSpec.evalOuterSurfaceAt(yCell, angCell, 0.016 * S);
        const cellGeo = makeLatheProfile([[0, -0.028 * S], [0.013 * S, -0.028 * S], [0.015 * S, -0.018 * S], [0.015 * S, 0.018 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]], 10);
        const cellMesh = makeMesh(`plasma_cell_${i + 1}`, cellGeo, i === 0 ? matMetal : matCore, false);
        cellMesh.position.set(cPos[0], cPos[1], cPos[2]);
        cellMesh.rotation.set(0.15, angCell, -0.45);
        trunk.torsoPivot.add(cellMesh);
        cellGeo.dispose();
    }

    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const rCore = 0.036 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [rCore * 1.32, -0.012 * S], [rCore * 1.36, 0.006 * S],
        [rCore * 1.12, 0.016 * S], [rCore * 0.85, 0.010 * S], [0, 0.010 * S]
    ], 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matMetal)));
    coreBezelGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, 0.004 * S], [rCore * 0.82, 0.008 * S], [rCore * 0.64, 0.022 * S], [0, 0.028 * S]
    ], 12);
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const packBackZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0)[2] - L.packD * 0.42;
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.65);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4, 0.90), 0.10);
    const packMesh = markNamedPart(makeMesh('exo_thruster_pack', packGeo, matArmor));
    packMesh.position.set(0, packY, packBackZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const packVentGeo = makeRecessedPanel(L.packW * 0.68, L.packH * 0.34, 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
    const packVent = makeMesh('exo_pack_vent', packVentGeo, matMetal);
    packVent.position.set(0, packY - L.packH * 0.24, packBackZ - L.packD * 0.5 - 0.004 * S);
    trunk.upperTorsoHost.add(packVent);
    packVentGeo.dispose();

    mountSurfaceDecal('exo_pack_emblem', packMesh, decalEmblem, [L.packW * 0.46, L.packW * 0.46], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, L.packH * 0.18], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    let thrusterLPivot = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tX = sgn * (L.packW * 0.58);
        const tY = packY + L.packH * 0.10;
        const tZ = packBackZ - 0.012 * S;
        makeStrutBetween(`thruster_bridge_${side}`, [sgn * L.packW * 0.34, tY, packBackZ], [tX, tY, tZ], [0.022 * S, 0.020 * S], matMetal, { embed: 0.022 * S, parent: trunk.upperTorsoHost });
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [tX, tY, tZ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 35] }
        });
        if (side === 'l') thrusterLPivot = tPivot;
        const podGeo = makeRoundedBox(0.072 * S, 0.14 * S, 0.082 * S, 0.018 * S, 2, 2.3, 0.86);
        const podMesh = markNamedPart(makeMesh(`thruster_pod_${side}`, podGeo, matTrim));
        podMesh.position.set(0, -0.02 * S, 0);
        tPivot.add(podMesh);
        podGeo.dispose();

        const rNozzle = 0.028 * S;
        const nozzleGeo = makeLatheProfile([
            [0, 0.01 * S], [rNozzle * 0.72, 0.01 * S], [rNozzle * 1.05, -0.048 * S],
            [rNozzle * 0.88, -0.056 * S], [0, -0.050 * S]
        ], 12);
        const nozzleMesh = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matMetal);
        nozzleMesh.position.set(0, -0.082 * S, -0.006 * S);
        nozzleMesh.rotation.x = 0.18;
        tPivot.add(nozzleMesh);
        nozzleGeo.dispose();

        const glowGeo = makeLatheProfile([[0, -0.048 * S], [rNozzle * 0.68, -0.052 * S], [rNozzle * 0.56, -0.060 * S], [0, -0.058 * S]], 10);
        const glowMesh = makeMesh(`thruster_glow_${side}`, glowGeo, matCore, false);
        glowMesh.position.set(0, -0.082 * S, -0.006 * S);
        glowMesh.rotation.x = 0.18;
        tPivot.add(glowMesh);
        glowGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matUndersuit);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.102 * S, 0.020 * S], [0.086 * S, 0.040 * S], [0.066 * S, 0.036 * S], [0, 0.030 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('neck_armor_collar', collarGeo, matMetal));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('trooper_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, vocoderFrame: matMetal, vocoderGlow: matCore }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: coreHex
    });

    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'tactical_helm') {
        const helmCfg = {
            style: 'combat_helm', expand: 1.08, crownExpand: 1.12, sideExpand: 1.08, backExpand: 1.10,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -38,
            chinGuard: true, browPeak: 0.018 * S, crownRidge: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('trooper_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', visorThick: 0.014 * S, keelRidge: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('trooper_visor', visorGeo, matVisor));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else if (headgearStyle === 'eva_dome') {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.12, crownExpand: 1.16, sideExpand: 1.12, backExpand: 1.14,
            wallThick: 0.022 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 40, faceBotElevDeg: -36
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('trooper_eva_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome', visorThick: 0.012 * S, domeBulge: 0.018 * S });
        const visorMesh = markNamedPart(makeMesh('trooper_eva_visor', visorGeo, matGlass));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        const helmCfg = {
            style: 'open_face', expand: 1.07, crownExpand: 1.10, sideExpand: 1.07, backExpand: 1.09,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 34, faceBotElevDeg: -26, cheekDropDeg: 16
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('trooper_recon_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('trooper_goggle_visor', visorGeo, matVisor));
        visorMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const aBase = evalVinylHeadPoint(L.headH, sgn * 36, 56, 0.006 * S);
        const aMid = [aBase[0] + sgn * 0.045 * S, aBase[1] + 0.075 * S, aBase[2] - 0.032 * S];
        const aTip = [aBase[0] + sgn * 0.078 * S, aBase[1] + 0.125 * S, aBase[2] - 0.078 * S];
        const antGeo = makeTaperedTube(
            [[aBase[0], aBase[1] + headCenterY, aBase[2]], [aMid[0], aMid[1] + headCenterY, aMid[2]], [aTip[0], aTip[1] + headCenterY, aTip[2]]],
            [0.016 * S, 0.011 * S, 0.008 * S], 10, 8
        );
        trunk.headPivot.add(makeMesh(`alien_antenna_${sgn > 0 ? 'l' : 'r'}`, antGeo, matTrim));
        antGeo.dispose();

        const bulbMesh = makeMesh(`antenna_tip_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.016 * S, 10, 8), matCore, false);
        bulbMesh.position.set(aTip[0], aTip[1] + headCenterY, aTip[2]);
        trunk.headPivot.add(bulbMesh);
    }

    const commBase = evalVinylHeadPoint(L.headH, -88, 12, 0.018 * S);
    const commPod = makeMesh('helmet_comm_pod_r', makeRoundedBox(0.034 * S, 0.062 * S, 0.056 * S, 0.010 * S, 2, 2.3), matMetal);
    commPod.position.set(commBase[0], commBase[1] + headCenterY, commBase[2]);
    trunk.headPivot.add(commPod);
    makeStrutBetween('helmet_comm_mast_r', [commBase[0] - 0.008 * S, commBase[1] + headCenterY + 0.018 * S, commBase[2] - 0.008 * S], [commBase[0] - 0.018 * S, commBase[1] + headCenterY + 0.16 * S, commBase[2] - 0.032 * S], [0.007 * S, 0.004 * S], matMetal, { embed: 0.010 * S, parent: trunk.headPivot });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUndersuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_plate_${side}`, bicepGeo, matArmor));
        bicepGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristStrip = makeMesh(`wrist_comm_${side}`, makeRoundedBox(0.022 * S, 0.056 * S, 0.026 * S, 0.005 * S, 2, 2.3), side === 'l' ? matCore : matTrim, false);
        wristStrip.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.52, 0.010 * S);
        arm.lowerAttachFrame.add(wristStrip);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimBar = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.024 * S, 0.020 * S, pH * 0.72, 0.005 * S, 2, 2.4), matTrim);
            trimBar.position.set(sgn * (pW * 0.44), 0.040 * S, 0);
            trimBar.rotation.z = -sgn * 0.42;
            pPivot.add(trimBar);

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.10 * S, 0.008 * S, 2, 2.4, 0.65), 0.10);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * (pW * 0.50), 0.072 * S, -0.010 * S);
                finMesh.rotation.z = -sgn * 0.25;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndersuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.76, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneePad = makeMesh(`knee_pad_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.4, 0.85), 0.10), matTrim);
        kneePad.position.set(0, -0.022 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matUndersuit, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packBackZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.015 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0, -0.14 * S, -0.018 * S], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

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