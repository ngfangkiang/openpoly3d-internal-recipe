// Asset: retro_toy_robot | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi articulated retro tin toy robot with recessed oscilloscope chest, wind-up key & 3 headgear styles.
export const meta = {
    id: 'retro_toy_robot',
    name: 'Retro Toy Robot',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'windup_key'],
    sceneTags: ['character', 'robot', 'toy', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tin_classic', options: ['tin_classic', 'atomic_mint', 'midnight_bot'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'twin_antenna', options: ['twin_antenna', 'fin_crest', 'radar_dish'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Tin Bot', values: { colorway: 'tin_classic', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'twin_antenna', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Bot', values: { colorway: 'atomic_mint', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'twin_antenna', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deluxe Heavy Bot', values: { colorway: 'tin_classic', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'fin_crest', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Night Bot', values: { colorway: 'midnight_bot', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'radar_dish', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Atomic Scout Bot', values: { colorway: 'atomic_mint', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'fin_crest', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_ray_blaster', 'jetpack_thruster_pack', 'arcade_claw_machine', 'vintage_crt_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, evalVinylHeadPoint,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tin_classic', 'atomic_mint', 'midnight_bot'], 'tin_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['twin_antenna', 'fin_crest', 'radar_dish'], 'twin_antenna');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        tin_classic: { body: '#2F6FD6', trim: '#C93B4B', rubber: '#323842', metal: '#B8C4D0', brass: '#D4A24C', face: '#F2E8D5', core: '#00E5FF' },
        atomic_mint: { body: '#4DB6AC', trim: '#E86A33', rubber: '#373F47', metal: '#C6D1DC', brass: '#E0B254', face: '#FFF6E5', core: '#FF9E2C' },
        midnight_bot: { body: '#3B4454', trim: '#56637A', rubber: '#222730', metal: '#98A4B3', brass: '#C79B4B', face: '#DCE4EE', core: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.tin_classic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        chestBayW: 0.17 * S * Math.min(1.12, buildWidth),
        chestBayH: 0.115 * S,
        chestBayD: 0.032 * S
    });

    const matBody = makeMat('mat_robot_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_robot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.16, hdrMetalness: 0.32, clearcoat: 0.25, clearcoatRoughness: 0.28
    });
    const matRubber = makeMat('mat_robot_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_robot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBrass = makeMat('mat_robot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matFace = makeMat('mat_robot_face', 'organic_skin', {
        color: pal.face, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_robot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false, renderOrder: 6
    });
    const matCore = makeMat('mat_robot_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    const matChestDecal = makeCanvasDecal('mat_robot_chest_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0E1C26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 3;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke();
        }
        for (let j = 1; j < 4; j++) {
            const gy = (h / 4) * j;
            ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke();
        }
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        for (let x = 28; x <= w - 28; x += 8) {
            const u = (x - 28) / (w - 56);
            const wave = Math.sin(u * Math.PI * 6) * (h * 0.22) * Math.sin(u * Math.PI);
            const y = h * 0.46 + wave;
            if (x === 28) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        for (let b = 0; b < 5; b++) {
            ctx.fillRect(34 + b * 36, h - 68, 26, 30);
        }
        ctx.fillStyle = '#E6F4FA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('MK-01', w - 32, h - 40, w * 0.38);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22, nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matBackDial = makeCanvasDecal('mat_robot_back_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#323842';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let k = 0; k < 8; k++) {
            const ang = -Math.PI * 0.8 + (k / 7) * Math.PI * 1.6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#323842';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('WIND', cx, cy + r * 0.64, r * 1.2);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tin_classic;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_robot_body) matByName.mat_robot_body.color.set(p.body);
        if (matByName.mat_robot_trim) matByName.mat_robot_trim.color.set(p.trim);
        if (matByName.mat_robot_rubber) matByName.mat_robot_rubber.color.set(p.rubber);
        if (matByName.mat_robot_metal) matByName.mat_robot_metal.color.set(p.metal);
        if (matByName.mat_robot_brass) matByName.mat_robot_brass.color.set(p.brass);
        if (matByName.mat_robot_face) matByName.mat_robot_face.color.set(p.face);
        if (matByName.mat_robot_core) {
            matByName.mat_robot_core.color.set(c);
            setDayEmissive(matByName.mat_robot_core, c, 0.35);
            setNightEmissive(matByName.mat_robot_core, c, 1.45);
        }
        if (matByName.mat_robot_chest_screen) {
            setDayEmissive(matByName.mat_robot_chest_screen, c, 0.22);
            setNightEmissive(matByName.mat_robot_chest_screen, c, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.040 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTrim));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const rHipBolt = 0.026 * S;
    const hipBoltGeo = makeLatheProfile([[0, 0], [rHipBolt, 0], [rHipBolt, 0.016 * S], [rHipBolt * 0.72, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const bolt = makeMesh(`hip_bolt_${sgn > 0 ? 'l' : 'r'}`, hipBoltGeo, matBrass);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        bolt.position.set(sgn * (pelvisW * 0.5 - 0.008 * S), 0.025 * S, 0);
        trunk.hipsPivot.add(bolt);
    }
    hipBoltGeo.dispose();

    const waistBellowsGeo = makeLatheProfile([
        [0, 0], [hipSlice.rx * 0.88, 0], [hipSlice.rx * 0.94, 0.022 * S],
        [hipSlice.rx * 0.86, 0.044 * S], [hipSlice.rx * 0.94, 0.066 * S], [0, 0.066 * S]
    ], 16, [1.0, 1.0, hipSlice.rz / Math.max(0.05, hipSlice.rx)]);
    const waistBellows = makeMesh('waist_bellows', waistBellowsGeo, matRubber);
    waistBellows.position.set(0, 0.062 * S, 0);
    trunk.hipsPivot.add(waistBellows);
    waistBellowsGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('robot_inner_torso', torsoSpec.makeTorsoGeo(), matRubber));
    trunk.torsoPivot.add(torsoMesh);

    const chassisShellGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.020 * S, hemFlare: 0.012 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('robot_chassis_shell', chassisShellGeo, matBody)));
    chassisShellGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const chestArmor = markNamedPart(makeMesh('robot_chest_armor', chestArmorGeo, matTrim));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.002 * S);
    const chestBayGeo = makeRecessedPanel(L.chestBayW, L.chestBayH, L.chestBayD, 0.014 * S, 0.014 * S, 0.004 * S, { face: '+z' });
    const chestBay = markNamedPart(makeMesh('chest_display_bay', chestBayGeo, matMetal));
    chestBay.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), chestFrontPt[2] + L.chestBayD * 0.36);
    trunk.upperTorsoHost.add(chestBay);
    chestBayGeo.dispose();

    mountSurfaceDecal('chest_oscilloscope_decal', chestBay, matChestDecal, [L.chestBayW - 0.030 * S, L.chestBayH - 0.030 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: trunk.upperTorsoHost
    });

    const glassGeo = makeRoundedBox(L.chestBayW - 0.026 * S, L.chestBayH - 0.026 * S, 0.006 * S, 0.002 * S, 2, 2.2);
    const chestGlass = makeMesh('chest_display_glass', glassGeo, matGlass, false);
    chestGlass.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), chestFrontPt[2] + L.chestBayD * 0.84);
    trunk.upperTorsoHost.add(chestGlass);
    glassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.42), torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, 0, 0.012 * S)[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreRingGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]], 14);
    const coreRing = makeMesh('chest_core_bezel', coreRingGeo, matBrass);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();
    const coreOrbGeo = makeLatheProfile([[0, 0], [0.021 * S, 0.002 * S], [0.020 * S, 0.014 * S], [0.011 * S, 0.024 * S], [0, 0.027 * S]], 14);
    const coreOrb = markNamedPart(makeMesh('chest_core_orb', coreOrbGeo, matCore, false));
    coreOrb.rotation.x = Math.PI * 0.5;
    coreOrb.position.set(0, 0, 0.008 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    const knobGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.015 * S], [0.009 * S, 0.019 * S], [0, 0.019 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knobPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, sgn * 0.34, 0.002 * S);
        const knob = makeMesh(`chest_knob_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(knobPt[0], trunk.toUpperTorsoY(L.torsoH * 0.42), knobPt[2]);
        trunk.upperTorsoHost.add(knob);
    }
    knobGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('robot_waist_belt', beltGeo, matMetal)));
    beltGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.060 * S, 0.052 * S, 0.022 * S, 0.009 * S, 2, 2.4);
    const buckle = makeMesh('robot_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const battPt = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.08, 0.012 * S);
    const battGeo = makeRoundedBox(0.048 * S, 0.092 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const battPack = markNamedPart(makeMesh('hip_battery_pack_r', battGeo, matTrim));
    battPack.position.set(battPt[0], battPt[1], battPt[2]);
    battPack.rotation.y = -0.35;
    trunk.torsoPivot.add(battPack);
    battGeo.dispose();
    const battCapGeo = makeRoundedBox(0.054 * S, 0.020 * S, 0.054 * S, 0.006 * S, 2, 2.2);
    const battCap = makeMesh('hip_battery_cap_r', battCapGeo, matBrass);
    battCap.position.set(battPt[0], battPt[1] + 0.048 * S, battPt[2]);
    battCap.rotation.y = -0.35;
    trunk.torsoPivot.add(battCap);
    battCapGeo.dispose();
    const battLedGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const battLed = makeMesh('hip_battery_led_r', battLedGeo, matCore, false);
    battLed.position.set(battPt[0] - 0.022 * S, battPt[1], battPt[2] + 0.010 * S);
    battLed.rotation.y = -0.35;
    trunk.torsoPivot.add(battLed);
    battLedGeo.dispose();

    const backSurfaceZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.60, Math.PI, 0)[2];
    const backPlateGeo = makeRoundedBox(L.torsoW * 0.68, L.torsoH * 0.58, 0.030 * S, 0.010 * S, 2, 2.3);
    const backPlate = markNamedPart(makeMesh('robot_back_plate', backPlateGeo, matMetal));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), backSurfaceZ - 0.006 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const rDialCap = 0.044 * S;
    const dialCapGeo = makeLatheProfile([[0, 0], [rDialCap, 0], [rDialCap, 0.012 * S], [rDialCap * 0.92, 0.016 * S], [0, 0.016 * S]], 16);
    const backDialCap = makeMesh('back_gauge_cap', dialCapGeo, matBrass);
    backDialCap.rotation.x = -Math.PI * 0.5;
    backDialCap.position.set(0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.44), backSurfaceZ - 0.018 * S);
    trunk.upperTorsoHost.add(backDialCap);
    dialCapGeo.dispose();
    mountSurfaceDecal('back_gauge_decal', backDialCap, matBackDial, [rDialCap * 1.72, rDialCap * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: trunk.upperTorsoHost
    });

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), backSurfaceZ - 0.022 * S], {
        role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const windupCollarGeo = makeLatheProfile([[0, -0.012 * S], [0.036 * S, -0.012 * S], [0.032 * S, 0.016 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 14);
    const windupCollar = makeMesh('windup_collar', windupCollarGeo, matBrass);
    windupCollar.rotation.x = -Math.PI * 0.5;
    windupPivot.add(windupCollar);
    windupCollarGeo.dispose();

    const windupShaftGeo = makeLatheProfile([[0, -0.020 * S], [0.016 * S, -0.020 * S], [0.016 * S, 0.095 * S], [0.022 * S, 0.110 * S], [0, 0.110 * S]], 12);
    const windupShaft = markNamedPart(makeMesh('windup_key_shaft', windupShaftGeo, matBrass));
    windupShaft.rotation.x = -Math.PI * 0.5;
    windupPivot.add(windupShaft);
    windupShaftGeo.dispose();

    const keyOuter = [
        [0, -0.018 * S], [0.042 * S, -0.068 * S], [0.118 * S, -0.072 * S], [0.148 * S, -0.028 * S],
        [0.148 * S, 0.028 * S], [0.118 * S, 0.072 * S], [0.042 * S, 0.068 * S], [0, 0.018 * S],
        [-0.042 * S, 0.068 * S], [-0.118 * S, 0.072 * S], [-0.148 * S, 0.028 * S],
        [-0.148 * S, -0.028 * S], [-0.118 * S, -0.072 * S], [-0.042 * S, -0.068 * S]
    ];
    const holeL = [[0.045 * S, -0.032 * S], [0.105 * S, -0.036 * S], [0.112 * S, 0], [0.105 * S, 0.036 * S], [0.045 * S, 0.032 * S]];
    const holeR = [[-0.045 * S, -0.032 * S], [-0.045 * S, 0.032 * S], [-0.105 * S, 0.036 * S], [-0.112 * S, 0], [-0.105 * S, -0.036 * S]];
    const keyBowGeo = makeBeveledExtrude(keyOuter, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, holes: [holeL, holeR] });
    const keyBow = markNamedPart(makeMesh('windup_key_bow', keyBowGeo, matBrass));
    keyBow.position.set(0, 0, -0.106 * S);
    windupPivot.add(keyBow);
    keyBowGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.066 * S, 0.026 * S], [0.056 * S, 0.044 * S],
        [0.064 * S, 0.064 * S], [0.056 * S, 0.084 * S], [0.060 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matRubber);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.016 * S], [0.080 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const collarMesh = makeMesh('neck_collar_ring', collarGeo, matBrass);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('robot_head_core', makeVinylHead(L.headH, 20), matFace));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const helmCfg = {
        style: 'open_face',
        expand: 0.016 * S,
        crownExpand: 0.022 * S,
        sideExpand: 0.018 * S,
        backExpand: 0.020 * S,
        wallThick: 0.016 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 28,
        faceBotElevDeg: -34,
        browOverhang: 0.014 * S
    };
    const helmGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('robot_helmet_casing', helmGeo, matBody));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.face, skinMat: matFace
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFace, nose: matBrass, vocoderFrame: matMetal, vocoderGlow: matCore
    }, { headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'visor_vocoder', accentColor: coreHex });

    const rEar = 0.056 * S;
    const earHubGeo = makeLatheProfile([
        [0, -0.012 * S], [rEar, -0.012 * S], [rEar, 0.018 * S], [rEar * 0.72, 0.032 * S],
        [rEar * 0.72, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const earCapGeo = makeLatheProfile([[0, 0], [rEar * 0.42, 0], [rEar * 0.42, 0.014 * S], [0, 0.016 * S]], 12);
    for (const sgn of [-1, 1]) {
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.014 * S);
        const earHub = markNamedPart(makeMesh(`ear_dial_${sgn > 0 ? 'l' : 'r'}`, earHubGeo, matMetal));
        earHub.rotation.z = -sgn * Math.PI * 0.5;
        earHub.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earHub);
        const earCap = makeMesh(`ear_cap_${sgn > 0 ? 'l' : 'r'}`, earCapGeo, matBrass);
        earCap.rotation.z = -sgn * Math.PI * 0.5;
        earCap.position.set(earPt[0] + sgn * 0.040 * S, L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earCap);
    }
    earHubGeo.dispose();
    earCapGeo.dispose();

    const earLeftPt = evalVinylHeadPoint(L.headH, 90, 4, 0.042 * S);
    const rfArmGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, 0.13 * S], [0, 0.13 * S]], 8);
    const rfArm = makeMesh('side_rangefinder_mast', rfArmGeo, matMetal);
    rfArm.position.set(earLeftPt[0] + 0.014 * S, L.headH * 0.46 + earLeftPt[1], earLeftPt[2]);
    trunk.headPivot.add(rfArm);
    rfArmGeo.dispose();
    const rfTipGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.036 * S, 0.006 * S, 2, 2.3);
    const rfTip = makeMesh('side_rangefinder_tip', rfTipGeo, matTrim);
    rfTip.position.set(earLeftPt[0] + 0.014 * S, L.headH * 0.46 + earLeftPt[1] + 0.135 * S, earLeftPt[2] + 0.008 * S);
    trunk.headPivot.add(rfTip);
    rfTipGeo.dispose();

    if (headgearStyle === 'twin_antenna') {
        const antBaseGeo = makeLatheProfile([[0, -0.012 * S], [0.022 * S, -0.012 * S], [0.018 * S, 0.018 * S], [0.007 * S, 0.125 * S], [0, 0.125 * S]], 10);
        const antOrbGeo = makeLatheProfile([[0, -0.018 * S], [0.018 * S, -0.008 * S], [0.020 * S, 0.005 * S], [0.012 * S, 0.018 * S], [0, 0.021 * S]], 12);
        for (const sgn of [-1, 1]) {
            const pt = evalVinylHeadPoint(L.headH, sgn * 48, 72, 0.014 * S);
            const antHost = makeOffsetGroup(trunk.headPivot, `antenna_${sgn > 0 ? 'l' : 'r'}_offset`, { rot: [0, 0, -sgn * 0.32], pos: [pt[0], L.headH * 0.46 + pt[1], pt[2]] });
            antHost.add(markNamedPart(makeMesh(`head_antenna_${sgn > 0 ? 'l' : 'r'}`, antBaseGeo, matBrass)));
            const orb = makeMesh(`head_antenna_orb_${sgn > 0 ? 'l' : 'r'}`, antOrbGeo, matCore, false);
            orb.position.set(0, 0.132 * S, 0);
            antHost.add(orb);
        }
        antBaseGeo.dispose();
        antOrbGeo.dispose();
    } else if (headgearStyle === 'fin_crest') {
        const finPts = [
            [-0.14 * S, -0.01 * S], [-0.10 * S, 0.075 * S], [0.02 * S, 0.115 * S],
            [0.10 * S, 0.078 * S], [0.11 * S, 0.0], [0.04 * S, -0.015 * S]
        ];
        const finGeo = makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S });
        const finMesh = markNamedPart(makeMesh('head_rocket_fin', finGeo, matTrim));
        finMesh.position.set(0, L.headH * 0.94, -0.012 * S);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();
        const finBaseGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.24 * S, 0.008 * S, 2, 2.2);
        const finBase = makeMesh('head_fin_collar', finBaseGeo, matBrass);
        finBase.position.set(0, L.headH * 0.93, -0.015 * S);
        trunk.headPivot.add(finBase);
        finBaseGeo.dispose();
    } else {
        const dishPt = evalVinylHeadPoint(L.headH, 32, 74, 0.016 * S);
        const dishHost = makeOffsetGroup(trunk.headPivot, 'head_radar_offset', { rot: [0.32, 0.25, -0.22], pos: [dishPt[0], L.headH * 0.46 + dishPt[1], dishPt[2]] });
        const dishGeo = makeLatheProfile([
            [0, -0.014 * S], [0.022 * S, -0.014 * S], [0.020 * S, 0.024 * S],
            [0.088 * S, 0.052 * S], [0.092 * S, 0.062 * S], [0.078 * S, 0.064 * S], [0.014 * S, 0.036 * S], [0, 0.034 * S]
        ], 18);
        dishHost.add(markNamedPart(makeMesh('head_radar_dish', dishGeo, matMetal)));
        dishGeo.dispose();
        const feedGeo = makeLatheProfile([[0, 0.026 * S], [0.008 * S, 0.026 * S], [0.006 * S, 0.092 * S], [0.014 * S, 0.102 * S], [0, 0.108 * S]], 10);
        dishHost.add(makeMesh('head_radar_feed', feedGeo, matCore, false));
        feedGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRubber, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_sleeve_${side}`, sleeveGeo, matBody));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.012 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matTrim)));
        bracerGeo.dispose();

        const elbowRingGeo = makeLatheProfile([[0, -0.016 * S], [0.056 * S, -0.016 * S], [0.060 * S, 0], [0.056 * S, 0.016 * S], [0, 0.016 * S]], 14);
        arm.lowerAttachFrame.add(makeMesh(`elbow_ring_${side}`, elbowRingGeo, matBrass));
        elbowRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matMetal, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeLatheProfile([[0, -0.014 * S], [0.068 * S, -0.014 * S], [0.064 * S, 0.022 * S], [0.036 * S, 0.038 * S], [0, 0.042 * S]], 14);
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matBrass);
            cap.rotation.z = -sgn * Math.PI * 0.38;
            cap.position.set(sgn * (L.shoulderHalfW - 0.006 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.022 * S), 0);
            trunk.upperTorsoHost.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRivetGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0, 0.016 * S]], 10);
            const pRivet = makeMesh(`pauldron_rivet_${side}`, pRivetGeo, matBrass);
            pRivet.rotation.z = -sgn * 0.45;
            pRivet.position.set(sgn * (pW * 0.52), 0.038 * S, 0);
            pPivot.add(pRivet);
            pRivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const cowlGeo = makeRoundedBox(pW * 0.72, 0.044 * S, 0.11 * S, 0.012 * S, 2, 2.3);
                const cowl = makeMesh(`pauldron_turbo_${side}`, cowlGeo, matMetal);
                cowl.rotation.z = -sgn * 0.25;
                cowl.position.set(sgn * (pW * 0.28), 0.058 * S, -0.008 * S);
                pPivot.add(cowl);
                cowlGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRubber, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_shell_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        const kneeGeo = makeRoundedBox(0.082 * S, 0.064 * S, 0.032 * S, 0.014 * S, 2, 2.4);
        const kneeCap = makeMesh(`knee_cap_${side}`, kneeGeo, matBrass);
        kneeCap.position.set(0, 0.006 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matRubber, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.88, trunk.toUpperTorsoY(L.shoulderLocalY + 0.075 * S), 0.01 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_robot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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