// Asset: worker_bot | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Industrial utility worker robot in vinyl_chibi proportions with modular headgear, chest core, and dorsal battery pack.

export const meta = {
    id: 'worker_bot',
    name: 'Industrial Worker Bot',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'robot', 'worker', 'industrial', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'cobalt_fleet', 'hazard_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hard_hat', options: ['hard_hat', 'visor_dome', 'antenna_open'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Unit', values: { colorway: 'safety_yellow', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'hard_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Courier Bot', values: { colorway: 'cobalt_fleet', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'antenna_open', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Loader Bot', values: { colorway: 'hazard_orange', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'hard_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Shift Dome', values: { colorway: 'cobalt_fleet', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'visor_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazmat Dome Unit', values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'visor_dome', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pneumatic_power_wrench', 'industrial_battery_pack', 'factory_cargo_crate', 'automated_assembly_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'cobalt_fleet', 'hazard_orange'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hard_hat', 'visor_dome', 'antenna_open'], 'hard_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        safety_yellow: { chassis: '#E8B228', frame: '#383F4B', vest: '#2A313D', steel: '#B8C4D0', face: '#DCE4EC', rubber: '#232830', core: '#00E5FF' },
        cobalt_fleet: { chassis: '#2F6FD6', frame: '#343C49', vest: '#262E3B', steel: '#C2CDD8', face: '#E2E9F0', rubber: '#222730', core: '#FF9E2C' },
        hazard_orange: { chassis: '#E06A2B', frame: '#363C47', vest: '#282F3A', steel: '#B4C0CC', face: '#DFE6EE', rubber: '#22262E', core: '#3FB950' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const coreHex = resolveHex(accentColor, pal.core);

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
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        packW: 0.22 * S * Math.min(1.12, buildWidth),
        packH: 0.24 * S,
        packD: 0.092 * S
    });

    const matChassis = makeMat('mat_bot_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bot_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matVest = makeMat('mat_bot_vest', 'cloth_accent', {
        color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_bot_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matFace = makeMat('mat_bot_face', 'organic_skin', {
        color: pal.face, roughness: 0.44, metalness: 0.04
    });
    const matRubber = makeMat('mat_bot_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matCore = makeMat('mat_bot_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.35] });

    const matChestDecal = makeCanvasDecal('mat_bot_chest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#222833';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#E8B228';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            const sx = 16 + i * 40;
            ctx.moveTo(sx, h - 26);
            ctx.lineTo(sx + 20, h - 26);
            ctx.lineTo(sx + 32, h - 54);
            ctx.lineTo(sx + 12, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UNIT-04', w * 0.5, 84, w - 44);
        ctx.fillStyle = coreHex;
        ctx.fillRect(36, 112, 110, 16);
        ctx.fillStyle = '#525964';
        ctx.fillRect(154, 112, 66, 16);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 18, w - 28, h - 36);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_bot_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3FB950';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.78, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.95, Math.PI * 2.22);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.45, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#B8C4D0';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('92%', cx, cy + r * 0.54, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_bot_chassis) matByName.mat_bot_chassis.color.set(p.chassis);
        if (matByName.mat_bot_frame) matByName.mat_bot_frame.color.set(p.frame);
        if (matByName.mat_bot_vest) matByName.mat_bot_vest.color.set(p.vest);
        if (matByName.mat_bot_steel) matByName.mat_bot_steel.color.set(p.steel);
        if (matByName.mat_bot_core) {
            matByName.mat_bot_core.color.set(c);
            setDayEmissive(matByName.mat_bot_core, c, 0.30);
            setNightEmissive(matByName.mat_bot_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matFrame));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const hipBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bolt = makeMesh(`hip_bolt_${side}`, hipBoltGeo, matSteel);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        bolt.position.set(sgn * (pelvisW * 0.48), 0.025 * S, 0);
        trunk.hipsPivot.add(bolt);
    }
    hipBoltGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('bot_torso', torsoSpec.makeTorsoGeo(), matFrame));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bot_harness_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('bot_chest_plate', chestPlateGeo, matChassis));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.72), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const rCore = 0.044 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [rCore * 1.18, -0.012 * S], [rCore * 1.18, 0.014 * S],
        [rCore * 0.94, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matSteel);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.004 * S], [rCore * 0.86, 0.004 * S], [rCore * 0.78, 0.025 * S], [0, 0.030 * S]
    ], 14);
    const coreLens = markNamedPart(makeMesh('chest_core_lens', coreLensGeo, matCore, false));
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    mountSurfaceDecal('chest_unit_badge', chestPlate, matChestDecal, [0.115 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.055 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.058 * S, 0.138 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bot_utility_belt', beltGeo, matRubber)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckle = makeMesh('bot_belt_buckle', buckleGeo, matSteel);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 1.32, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.074 * S, 0.014 * S, 2, 2.4);
    const pouch = markNamedPart(makeMesh('bot_tool_pouch_l', pouchGeo, matChassis));
    pouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const clipPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.28, 0.012 * S);
    const clipGeo = makeRoundedBox(0.028 * S, 0.068 * S, 0.044 * S, 0.006 * S, 2, 2.4);
    const clip = makeMesh('bot_tool_clip_r', clipGeo, matSteel);
    clip.position.set(clipPos[0], clipPos[1], clipPos[2]);
    trunk.torsoPivot.add(clip);
    clipGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('bot_diag_strap', strapGeo, matRubber));
    strapGeo.dispose();

    const backY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const backSurfaceZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0)[2];
    const packCenterZ = backSurfaceZ - L.packD * 0.38;
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4, 0.94), 0.10);
    const packBody = markNamedPart(makeMesh('bot_power_pack', packGeo, matFrame));
    packBody.position.set(0, backY, packCenterZ);
    trunk.upperTorsoHost.add(packBody);
    packGeo.dispose();

    const rCell = 0.032 * S;
    const cellGeo = makeLatheProfile([
        [0, -0.088 * S], [rCell, -0.088 * S], [rCell, 0.084 * S],
        [rCell * 0.72, 0.094 * S], [0, 0.094 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cell = makeMesh(`power_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matChassis);
        cell.position.set(sgn * (L.packW * 0.34), backY, packCenterZ - L.packD * 0.24);
        trunk.upperTorsoHost.add(cell);
    }
    cellGeo.dispose();

    const handleGeo = makeTaperedTube([
        [-L.packW * 0.30, backY + L.packH * 0.44, packCenterZ],
        [-L.packW * 0.26, backY + L.packH * 0.62, packCenterZ - 0.012 * S],
        [L.packW * 0.26, backY + L.packH * 0.62, packCenterZ - 0.012 * S],
        [L.packW * 0.30, backY + L.packH * 0.44, packCenterZ]
    ], 0.012 * S, 12, 8);
    trunk.upperTorsoHost.add(makeMesh('power_pack_handle', handleGeo, matSteel));
    handleGeo.dispose();

    const rGauge = 0.040 * S;
    const gaugeCapGeo = makeLatheProfile([
        [0, 0], [rGauge * 1.12, 0], [rGauge * 1.12, 0.016 * S], [rGauge, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const gaugeCap = makeMesh('power_pack_gauge_cap', gaugeCapGeo, matSteel);
    gaugeCap.rotation.x = -Math.PI * 0.5;
    gaugeCap.position.set(0, backY + 0.024 * S, packCenterZ - L.packD * 0.46);
    trunk.upperTorsoHost.add(gaugeCap);
    gaugeCapGeo.dispose();

    mountSurfaceDecal('power_pack_gauge_face', gaugeCap, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const louverGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 2; i++) {
        const louver = makeMesh(`power_pack_louver_${i + 1}`, louverGeo, matRubber);
        louver.position.set(0, backY - 0.052 * S - i * 0.026 * S, packCenterZ - L.packD * 0.48);
        trunk.upperTorsoHost.add(louver);
    }
    louverGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFrame);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.016 * S],
        [0.084 * S, 0.034 * S], [0.068 * S, 0.040 * S], [0, 0.040 * S]
    ], 14);
    const collarMesh = makeMesh('neck_collar_ring', collarGeo, matSteel);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('bot_head', makeVinylHead(L.headH, 20), matFace));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.frame, skinMat: matFace
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFace, vocoderFrame: matFrame, vocoderGlow: matCore
    }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'visor_vocoder', accentColor: coreHex
    });

    const earGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.056 * S, 0.024 * S], [0.042 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.008 * S);
        const earPod = makeMesh(`ear_sensor_${side}`, earGeo, matFrame);
        earPod.rotation.z = -sgn * Math.PI * 0.5;
        earPod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earPod);
    }
    earGeo.dispose();

    const antBasePt = evalVinylHeadPoint(L.headH, -88, 12, 0.012 * S);
    const antShaftGeo = makeTaperedTube([
        [antBasePt[0], L.headH * 0.46 + antBasePt[1], antBasePt[2]],
        [antBasePt[0] - 0.024 * S, L.headH * 0.46 + antBasePt[1] + 0.14 * S, antBasePt[2] - 0.016 * S]
    ], [0.011 * S, 0.006 * S], 8, 8);
    trunk.headPivot.add(makeMesh('comm_antenna_r', antShaftGeo, matSteel));
    antShaftGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const antTip = makeMesh('comm_antenna_tip_r', antTipGeo, matCore, false);
    antTip.position.set(antBasePt[0] - 0.024 * S, L.headH * 0.46 + antBasePt[1] + 0.148 * S, antBasePt[2] - 0.016 * S);
    trunk.headPivot.add(antTip);
    antTipGeo.dispose();

    if (headgearStyle === 'hard_hat') {
        const hatGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.07, crownRidge: 0.024 * S, brimWidth: 0.038 * S
        });
        const hatMesh = markNamedPart(makeMesh('bot_hard_hat', hatGeo, matChassis));
        hatMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hatMesh);
        hatGeo.dispose();

        const lampPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const lampHousingGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const lampHousing = markNamedPart(makeMesh('hat_headlamp_housing', lampHousingGeo, matFrame));
        lampHousing.position.set(0, L.headH * 0.46 + lampPt[1], lampPt[2]);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const lampLensGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.2);
        const lampLens = makeMesh('hat_headlamp_lens', lampLensGeo, matCore, false);
        lampLens.position.set(0, L.headH * 0.46 + lampPt[1], lampPt[2] + 0.018 * S);
        trunk.headPivot.add(lampLens);
        lampLensGeo.dispose();
    } else if (headgearStyle === 'visor_dome') {
        const helmCfg = {
            style: 'eva_helmet', expand: 1.08, faceOpenHalfWDeg: 56, faceTopElevDeg: 36, faceBotElevDeg: -34
        };
        const domeShellGeo = makeHelmetShell(L.headH, helmCfg);
        const domeShell = markNamedPart(makeMesh('bot_dome_helmet', domeShellGeo, matChassis));
        domeShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(domeShell);
        domeShellGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('bot_dome_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const beaconPt = evalVinylHeadPoint(L.headH, 0, 88, 0.030 * S);
        const beaconGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.028 * S], [0, 0.034 * S]], 10);
        const beacon = makeMesh('dome_top_beacon', beaconGeo, matCore, false);
        beacon.position.set(0, L.headH * 0.46 + beaconPt[1], beaconPt[2]);
        trunk.headPivot.add(beacon);
        beaconGeo.dispose();
    } else {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.05, faceOpenHalfWDeg: 64, faceTopElevDeg: 28, backCutRatio: 0.42
        });
        const capMesh = markNamedPart(makeMesh('bot_sensor_cap', capGeo, matChassis));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 14, 72, 0.012 * S);
        const auxAntGeo = makeTaperedTube([
            [crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]],
            [crownPt[0] + 0.036 * S, L.headH * 0.46 + crownPt[1] + 0.105 * S, crownPt[2] - 0.022 * S]
        ], [0.010 * S, 0.005 * S], 8, 8);
        trunk.headPivot.add(makeMesh('crown_telemetry_ant', auxAntGeo, matSteel));
        auxAntGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.048 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.82, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_guard_${side}`, bicepCuffGeo, matChassis));
        bicepCuffGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`forearm_bracer_${side}`, bracerGeo, matChassis)));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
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
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matChassis));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const bumperGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.115 * S, 0.008 * S, 2, 2.4);
                const bumper = makeMesh(`pauldron_bumper_${side}`, bumperGeo, matSteel);
                bumper.position.set(sgn * (pW * 0.36), 0.056 * S, 0);
                pPivot.add(bumper);
                bumperGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legLimScale = roleProfile.limitsScale || 1.0;
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * legLimScale), Math.round(40 * legLimScale)], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_guard_${side}`, thighCuffGeo, matChassis));
        thighCuffGeo.dispose();

        const kneeGeo = makeRoundedBox(0.074 * S, 0.072 * S, 0.044 * S, 0.018 * S, 2, 2.4);
        const kneeCap = makeMesh(`knee_bumper_${side}`, kneeGeo, matSteel);
        kneeCap.position.set(0, -0.02 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matChassis, sole: matRubber, hardware: matSteel
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, backY, packCenterZ - L.packD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.86), trunk.toUpperTorsoY(L.shoulderLocalY + 0.072 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_worker_bot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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