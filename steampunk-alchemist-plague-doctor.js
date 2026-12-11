// Asset: steampunk_alchemist_plague_doctor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi Steampunk Alchemist

export const meta = {
    id: 'steampunk_alchemist_plague_doctor',
    name: 'Steampunk Alchemist Plague Doctor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'steampunk', 'alchemist', 'plague_doctor', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'emerald_apothecary', 'crimson_inquisitor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wide_brim_hat', options: ['wide_brim_hat', 'hooded_cowl', 'bare_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Alchemist', values: { colorway: 'obsidian_brass', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'wide_brim_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Apothecary', values: { colorway: 'emerald_apothecary', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_mask', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Plague Warden', values: { colorway: 'crimson_inquisitor', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'wide_brim_hat', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Aether Night Watch', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hooded_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Botanist', values: { colorway: 'emerald_apothecary', accentColor: '#FF9E2C', buildWidth: 0.97, pauldronsTier: 1, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: [
        'alchemist_brass_censer_staff',
        'steampunk_elixir_backpack',
        'plague_doctor_apothecary_satchel',
        'victorian_alchemy_workbench'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
        makeSubdividedSheet, makeVinylHead, makeHoodShell, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, evalVinylHeadPoint, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'emerald_apothecary', 'crimson_inquisitor'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wide_brim_hat', 'hooded_cowl', 'bare_mask'], 'wide_brim_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_brass: { coat: '#2A2E38', vest: '#3E4654', leather: '#4D3222', brass: '#D4A24C', iron: '#3B424D', mask: '#E8DEC8', elixir: '#3FE070' },
        emerald_apothecary: { coat: '#264A3E', vest: '#3A5E4F', leather: '#5A3A22', brass: '#E0B45A', iron: '#363E46', mask: '#EFE6D0', elixir: '#00E5FF' },
        crimson_inquisitor: { coat: '#5E232B', vest: '#2B2A33', leather: '#3E271E', brass: '#D9A441', iron: '#343942', mask: '#E5DAC2', elixir: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const elixirHex = resolveHex(accentColor, pal.elixir);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        packDepth: 0.145 * S,
        packWidth: 0.25 * S,
        packHeight: 0.30 * S
    });

    const matCoat = makeMat('mat_plague_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.74, metalness: 0.04, microKind: 'leather', aoBottom: 0.70
    });
    const matVest = makeMat('mat_plague_vest', 'cloth_accent', {
        color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_plague_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_plague_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matIron = makeMat('mat_plague_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matMask = makeMat('mat_plague_mask', 'organic_skin', {
        color: pal.mask, roughness: 0.46, metalness: 0.03, aoBottom: 0.78
    });
    const matGlass = makeMat('mat_plague_glass', 'glass_clear', {
        color: '#B8ECFA', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 6
    });
    const matElixir = makeMat('mat_plague_elixir', 'emissive_core', {
        color: elixirHex, roughness: 0.12, metalness: 0.10,
        emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: elixirHex, dayEmissiveIntensity: 0.35,
        nightEmissive: elixirHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matElixir, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

    const matGaugeDecal = makeCanvasDecal('mat_plague_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#F3E8CE';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4B3621';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = -Math.PI * 0.75 + (i / 11) * Math.PI * 1.5;
            const r0 = rad * (i % 3 === 0 ? 0.66 : 0.76);
            const r1 = rad * 0.90;
            ctx.strokeStyle = i >= 9 ? '#C93B4B' : '#2C241E';
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.018;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.strokeStyle = '#B8332A';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.45) * rad * 0.68, cy + Math.sin(-0.45) * rad * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B2D22';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.58, w * 0.55);
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: '#3A3222', dayEmissiveIntensity: 0.08,
        nightEmissive: elixirHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.elixir);
        if (matByName.mat_plague_coat) matByName.mat_plague_coat.color.set(p.coat);
        if (matByName.mat_plague_vest) matByName.mat_plague_vest.color.set(p.vest);
        if (matByName.mat_plague_leather) matByName.mat_plague_leather.color.set(p.leather);
        if (matByName.mat_plague_brass) matByName.mat_plague_brass.color.set(p.brass);
        if (matByName.mat_plague_iron) matByName.mat_plague_iron.color.set(p.iron);
        if (matByName.mat_plague_mask) matByName.mat_plague_mask.color.set(p.mask);
        if (matByName.mat_plague_elixir) {
            matByName.mat_plague_elixir.color.set(g);
            setDayEmissive(matByName.mat_plague_elixir, g, 0.35);
            setNightEmissive(matByName.mat_plague_elixir, g, 1.45);
        }
        if (matByName.mat_plague_gauge_decal) {
            setNightEmissive(matByName.mat_plague_gauge_decal, g, 0.45);
        }
    });

    // 1. Humanoid Rig Trunk & Torso Core
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matVest);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('alchemist_vest', vestGeo, matVest));
    vestGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.016 * S, thickness: 0.018 * S, openFrontDeg: 34, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('plague_trench_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('alchemist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.054 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckle = makeMesh('belt_brass_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const buckleCore = makeMesh('belt_buckle_gem', buckleCoreGeo, matElixir, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    // Right-hip asymmetric apothecary leather satchel
    const satchelPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.48, 0.022 * S);
    const satchelGeo = makeRoundedBox(0.058 * S, 0.105 * S, 0.115 * S, 0.016 * S, 2, 2.4);
    const satchel = markNamedPart(makeMesh('hip_apothecary_satchel', satchelGeo, matLeather));
    satchel.position.set(satchelPos[0], satchelPos[1], satchelPos[2]);
    satchel.rotation.z = 0.14;
    trunk.torsoPivot.add(satchel);
    satchelGeo.dispose();

    const satchelClaspGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    const satchelClasp = makeMesh('satchel_brass_clasp', satchelClaspGeo, matBrass, false);
    satchelClasp.position.set(satchelPos[0] - 0.028 * S, satchelPos[1] + 0.012 * S, satchelPos[2]);
    trunk.torsoPivot.add(satchelClasp);
    satchelClaspGeo.dispose();

    // Diagonal asymmetric bandolier + 3 glowing elixir vials
    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.36, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.008 * S, strapWidth: 0.044 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('alchemist_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rVial = 0.0145 * S;
    const vialH = 0.068 * S;
    const vialSlots = [
        { y: L.torsoH * 0.68, ang: 0.36 },
        { y: L.torsoH * 0.54, ang: 0.08 },
        { y: L.torsoH * 0.40, ang: -0.22 }
    ];
    for (let i = 0; i < vialSlots.length; i++) {
        const vs = vialSlots[i];
        const vp = torsoSpec.evalOuterSurfaceAt(vs.y, vs.ang, 0.018 * S);
        const vHolder = makeMesh(`bandolier_vial_cap_${i}`, makeLatheProfile([
            [0, 0], [rVial * 0.92, 0], [rVial * 1.12, 0.008 * S], [rVial * 1.12, 0.018 * S], [rVial * 0.7, 0.024 * S], [0, 0.024 * S]
        ], 10), matBrass, false);
        vHolder.position.set(vp[0], vp[1] + vialH * 0.32, vp[2]);
        vHolder.rotation.set(0.12, vs.ang, -0.42);
        trunk.torsoPivot.add(vHolder);

        const vCore = makeMesh(`bandolier_vial_elixir_${i}`, new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, vialH * 0.68, 8), matElixir, false);
        vCore.position.set(vp[0], vp[1] - 0.004 * S, vp[2]);
        vCore.rotation.set(0.12, vs.ang, -0.42);
        trunk.torsoPivot.add(vCore);

        const vGlass = makeMesh(`bandolier_vial_glass_${i}`, makeLatheProfile([
            [0, -vialH * 0.44], [rVial * 0.85, -vialH * 0.44], [rVial, -vialH * 0.30], [rVial, vialH * 0.34], [rVial * 0.68, vialH * 0.44], [0, vialH * 0.44]
        ], 10), matGlass, false);
        vGlass.position.set(vp[0], vp[1], vp[2]);
        vGlass.rotation.set(0.12, vs.ang, -0.42);
        trunk.torsoPivot.add(vGlass);
    }

    // Upper-left chest circular brass pressure gauge
    const rGauge = 0.032 * S;
    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, -0.34, 0.006 * S);
    const gaugeBezelGeo = makeLatheProfile([
        [0, -0.010 * S], [rGauge * 1.08, -0.010 * S], [rGauge * 1.14, 0.0], [rGauge * 1.04, 0.014 * S], [rGauge * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const gaugeMesh = makeMesh('chest_pressure_gauge', gaugeBezelGeo, matBrass, false);
    gaugeMesh.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    gaugeMesh.rotation.set(Math.PI * 0.5, 0, 0.28);
    trunk.upperTorsoHost.add(gaugeMesh);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('chest_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.56, rGauge * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    // 2. Sculpted Standing Victorian Collar & Neck Bridge
    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.96, rNeck * 1.08, 0.12 * S, 12), matLeather);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.126 * S, 0.028 * S], [0.118 * S, 0.088 * S],
        [0.098 * S, 0.094 * S], [0.088 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('victorian_high_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.042 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // 3. Head, Plague Beak Mask, Brass Goggles & Headgear
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matMask));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: elixirHex, pupilShape: 'round',
            highlightStyle: 'anime_dual', showLash: false, showEyelid: true, skinMat: matMask
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    // Sculpted 3D Plague Doctor Beak
    const beakPath = [
        [0, L.headH * 0.42, L.headRz * 0.62],
        [0, L.headH * 0.39, L.headRz * 1.08],
        [0, L.headH * 0.33, L.headRz * 1.48],
        [0, L.headH * 0.24, L.headRz * 1.76]
    ];
    const beakProfile = [
        [0, 1.0], [0.78, 0.32], [0.96, -0.35], [0.46, -0.88],
        [0, -1.0], [-0.46, -0.88], [-0.96, -0.35], [-0.78, 0.32]
    ];
    const beakGeo = makeLoftSurface(beakPath, [
        { t: 0.0, profile: beakProfile, scaleX: 0.082 * S, scaleY: 0.088 * S },
        { t: 0.35, profile: beakProfile, scaleX: 0.064 * S, scaleY: 0.068 * S },
        { t: 0.72, profile: beakProfile, scaleX: 0.038 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: beakProfile, scaleX: 0.012 * S, scaleY: 0.014 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const beakMesh = markNamedPart(makeMesh('plague_mask_beak', beakGeo, matMask));
    trunk.headPivot.add(beakMesh);
    beakGeo.dispose();

    const beakRidgeGeo = makeTaperedTube([
        [0, L.headH * 0.49, L.headRz * 0.76],
        [0, L.headH * 0.44, L.headRz * 1.15],
        [0, L.headH * 0.36, L.headRz * 1.52],
        [0, L.headH * 0.25, L.headRz * 1.77]
    ], [0.011 * S, 0.010 * S, 0.008 * S, 0.005 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    trunk.headPivot.add(makeMesh('beak_brass_spine', beakRidgeGeo, matBrass, false));
    beakRidgeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventRing = makeMesh(`beak_vent_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.022 * S, 0.008 * S], [0.017 * S, 0.012 * S], [0, 0.012 * S]
        ], 10), matBrass, false);
        ventRing.position.set(sgn * 0.042 * S, L.headH * 0.35, L.headRz * 1.24);
        ventRing.rotation.set(0.18, sgn * 0.65, -sgn * Math.PI * 0.5);
        trunk.headPivot.add(ventRing);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matMask }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'none',
        extraFeatureMeshes: [{ mesh: beakMesh, partRole: 'nose' }]
    });

    // Brass Steampunk Goggles + Lenses + Strap
    const rGoggle = 0.056 * S;
    const gogglePositions = [];
    for (const sgn of [-1, 1]) {
        const gp = evalVinylHeadPoint(L.headH, sgn * 24, -3, 0.012 * S);
        const gWorld = [gp[0], gp[1] + L.headH * 0.46, gp[2]];
        gogglePositions.push(gWorld);

        const gRimGeo = makeLatheProfile([
            [rGoggle * 0.78, -0.014 * S], [rGoggle * 1.08, -0.014 * S], [rGoggle * 1.12, 0.018 * S],
            [rGoggle * 0.96, 0.026 * S], [rGoggle * 0.80, 0.018 * S], [rGoggle * 0.78, -0.014 * S]
        ], 16);
        const gRim = markNamedPart(makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, gRimGeo, matBrass));
        gRim.position.set(gWorld[0], gWorld[1], gWorld[2]);
        gRim.rotation.set(Math.PI * 0.5, sgn * 0.32, 0);
        trunk.headPivot.add(gRim);
        gRimGeo.dispose();

        const gLensGeo = makeLatheProfile([
            [0, 0], [rGoggle * 0.84, 0], [rGoggle * 0.84, 0.008 * S], [rGoggle * 0.45, 0.016 * S], [0, 0.018 * S]
        ], 14);
        const gLens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, gLensGeo, matGlass, false);
        gLens.position.set(gWorld[0], gWorld[1], gWorld[2]);
        gLens.rotation.set(Math.PI * 0.5, sgn * 0.32, 0);
        trunk.headPivot.add(gLens);
        gLensGeo.dispose();

        const gGlowRing = makeMesh(`goggle_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rGoggle * 0.76, 0.005 * S, 6, 16), matElixir, false);
        gGlowRing.position.set(gWorld[0], gWorld[1], gWorld[2] + 0.008 * S);
        gGlowRing.rotation.set(0, sgn * 0.32, 0);
        trunk.headPivot.add(gGlowRing);
    }

    makeStrutBetween('goggle_nose_bridge', gogglePositions[0], gogglePositions[1], 0.009 * S, matBrass, {
        embed: 0.004 * S, radialSeg: 8, shadow: false, parent: trunk.headPivot
    });

    const strapPts = [];
    for (let i = 0; i <= 14; i++) {
        const az = 36 + (i / 14) * 288;
        const p = evalVinylHeadPoint(L.headH, az, -2, 0.008 * S);
        strapPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
    }
    const goggleStrapGeo = makeTaperedTube(strapPts, 0.016 * S, 20, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    trunk.headPivot.add(makeMesh('goggle_head_strap', goggleStrapGeo, matLeather, false));
    goggleStrapGeo.dispose();

    // Headgear Styles (wide_brim_hat | hooded_cowl | bare_mask)
    if (headgearStyle === 'wide_brim_hat') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'plague_hat_offset', [0.06, 0, 0.085], [0, L.headH * 0.78, -0.01 * S]);
        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.22 * S, -0.012 * S], [0.33 * S, -0.004 * S], [0.365 * S, 0.018 * S],
            [0.345 * S, 0.026 * S], [0.21 * S, 0.010 * S], [0, 0.010 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('plague_hat_brim', brimGeo, matCoat)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.002 * S], [0.215 * S, 0.002 * S], [0.205 * S, 0.06 * S],
            [0.172 * S, 0.165 * S], [0.155 * S, 0.195 * S], [0, 0.205 * S]
        ], 22);
        hatGroup.add(markNamedPart(makeMesh('plague_hat_crown', crownGeo, matCoat)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0.212 * S, 0.008 * S], [0.220 * S, 0.012 * S], [0.216 * S, 0.056 * S],
            [0.204 * S, 0.058 * S], [0.212 * S, 0.008 * S]
        ], 22);
        hatGroup.add(makeMesh('plague_hat_band', bandGeo, matLeather, false));
        bandGeo.dispose();

        const hatBuckle = makeMesh('hat_brass_buckle', makeRoundedBox(0.052 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.4), matBrass, false);
        hatBuckle.position.set(0.06 * S, 0.036 * S, 0.212 * S);
        hatBuckle.rotation.y = 0.28;
        hatGroup.add(hatBuckle);

        const hatGearGeo = makeBeveledExtrude(makeCogPoints(10, 0.036 * S, 0.026 * S, 0.48), 0.010 * S, 0.003 * S, { axis: 'z' });
        const hatGear = makeMesh('hat_brass_cog', hatGearGeo, matBrass, false);
        hatGear.position.set(-0.18 * S, 0.055 * S, 0.125 * S);
        hatGear.rotation.y = -0.96;
        hatGroup.add(hatGear);
        hatGearGeo.dispose();
    } else if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.10, faceOpenHalfWDeg: 56, browPeak: 0.028 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('plague_alchemist_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, 48, 0.038 * S);
        const browClasp = makeMesh('hood_brow_clasp', makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
        browClasp.position.set(claspPt[0], claspPt[1] + L.headH * 0.46, claspPt[2]);
        trunk.headPivot.add(browClasp);
    } else {
        const skullCapPts = [];
        for (let i = 0; i <= 10; i++) {
            const el = 32 + (i / 10) * 116;
            const az = el <= 90 ? 0 : 180;
            const clampedEl = el <= 90 ? el : 180 - el;
            const p = evalVinylHeadPoint(L.headH, az, clampedEl, 0.008 * S);
            skullCapPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const harnessGeo = makeTaperedTube(skullCapPts, 0.018 * S, 16, 8, { profile: 'strap', aspect: 0.42, widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('mask_crown_harness', harnessGeo, matLeather, false)));
        harnessGeo.dispose();
    }

    // 4. Back Focal Hero: Brass Alchemical Distiller Pack + Spinning Core Pivot
    const packZ = -(L.torsoD * 0.5 + 0.022 * S);
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const packFrameGeo = makeRoundedBox(L.packWidth, L.packHeight, 0.065 * S, 0.020 * S, 2, 2.4);
    const packFrame = markNamedPart(makeMesh('alchemist_pack_frame', packFrameGeo, matIron));
    packFrame.position.set(0, packCenterY, packZ - 0.022 * S);
    trunk.upperTorsoHost.add(packFrame);
    packFrameGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`pack_mount_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.075 * S, packCenterY + 0.08 * S, packZ + 0.03 * S],
            [sgn * 0.082 * S, packCenterY + 0.07 * S, packZ - 0.04 * S],
            0.014 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: trunk.upperTorsoHost }
        );
    }

    // Central Alembic Tank + Autonomous core_pivot
    const rTank = 0.056 * S;
    const tankZ = packZ - 0.082 * S;
    const alembicGlassGeo = makeLatheProfile([
        [0, -0.105 * S], [rTank, -0.105 * S], [rTank * 1.04, 0], [rTank, 0.105 * S], [0, 0.105 * S]
    ], 16);
    const alembicGlass = markNamedPart(makeMesh('alembic_glass_chamber', alembicGlassGeo, matGlass, false));
    alembicGlass.position.set(0, packCenterY + 0.01 * S, tankZ);
    trunk.upperTorsoHost.add(alembicGlass);
    alembicGlassGeo.dispose();

    for (const capSide of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.018 * S], [rTank * 1.14, -0.018 * S], [rTank * 1.18, 0.0],
            [rTank * 1.06, 0.022 * S], [0, 0.024 * S]
        ], 16);
        const cap = makeMesh(`alembic_cap_${capSide > 0 ? 'top' : 'bot'}`, capGeo, matBrass);
        cap.position.set(0, packCenterY + 0.01 * S + capSide * 0.112 * S, tankZ);
        if (capSide < 0) cap.rotation.x = Math.PI;
        trunk.upperTorsoHost.add(cap);
        capGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packCenterY + 0.01 * S, tankZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const coreElixirGeo = makeLatheProfile([
        [0, -0.086 * S], [rTank * 0.74, -0.082 * S], [rTank * 0.78, 0.0],
        [rTank * 0.72, 0.072 * S], [0, 0.082 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('alembic_elixir_core', coreElixirGeo, matElixir, false)));
    coreElixirGeo.dispose();

    const agitatorGeo = makeBeveledExtrude(makeCogPoints(6, rTank * 0.62, rTank * 0.40, 0.45), 0.010 * S, 0.002 * S, { axis: 'y' });
    corePivot.add(makeMesh('alembic_brass_rotor', agitatorGeo, matBrass, false));
    agitatorGeo.dispose();

    // Top pressure-relief valve wheel + flanking copper canisters & condenser coils
    const valveGeo = makeBeveledExtrude(makeCogPoints(8, 0.038 * S, 0.028 * S, 0.46), 0.010 * S, 0.003 * S, { axis: 'y' });
    const valveWheel = makeMesh('alembic_valve_wheel', valveGeo, matBrass, false);
    valveWheel.position.set(0, packCenterY + 0.156 * S, tankZ);
    trunk.upperTorsoHost.add(valveWheel);
    valveGeo.dispose();

    const rCanister = 0.032 * S;
    for (const sgn of [-1, 1]) {
        const canX = sgn * 0.102 * S;
        const canGeo = makeLatheProfile([
            [0, -0.088 * S], [rCanister, -0.082 * S], [rCanister * 1.04, 0],
            [rCanister, 0.082 * S], [0, 0.092 * S]
        ], 14);
        const canister = makeMesh(`pack_canister_${sgn > 0 ? 'l' : 'r'}`, canGeo, matBrass);
        canister.position.set(canX, packCenterY - 0.01 * S, packZ - 0.058 * S);
        trunk.upperTorsoHost.add(canister);
        canGeo.dispose();

        const pipeGeo = makeTaperedTube([
            [canX, packCenterY + 0.075 * S, packZ - 0.058 * S],
            [canX * 0.92, packCenterY + 0.135 * S, packZ - 0.072 * S],
            [sgn * 0.036 * S, packCenterY + 0.125 * S, tankZ]
        ], 0.010 * S, 12, 8);
        trunk.upperTorsoHost.add(makeMesh(`pack_condenser_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass, false));
        pipeGeo.dispose();
    }

    // Rear circular pressure dial on alembic lower housing
    const rRearDial = 0.026 * S;
    const rearDialMesh = makeMesh('pack_rear_gauge', makeLatheProfile([
        [0, -0.008 * S], [rRearDial * 1.12, -0.008 * S], [rRearDial * 1.12, 0.010 * S], [0, 0.010 * S]
    ], 14), matBrass, false);
    rearDialMesh.position.set(0, packCenterY - 0.095 * S, tankZ - rTank - 0.006 * S);
    rearDialMesh.rotation.x = -Math.PI * 0.5;
    trunk.upperTorsoHost.add(rearDialMesh);
    mountSurfaceDecal('pack_rear_gauge_face', rearDialMesh, matGaugeDecal, [rRearDial * 1.64, rRearDial * 1.64], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    // 5. Skinned Waist Coattails (robe_hem_1..2_bone)
    const coatTailPivot = makeBonePivot('coat_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.018 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 35], z: [-15, 15] }
    });
    const coatTailGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.42 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.065 * S, wrapCurvX: 1.4, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const coatTailRig = bindAutoSkinByAxis('coat_tail_skirt', coatTailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: coatTailPivot
    });
    coatTailGeo.dispose();
    if (coatTailRig && coatTailRig.bones) {
        for (let b = 0; b < coatTailRig.bones.length; b++) {
            registerJoint(coatTailRig.bones[b], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-18, 32], z: [-14, 14] }
            });
        }
    }

    // 6. Skinned Arms, Cuffs, Gloved Mitten Hands & Tiered Brass Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_brass_band_${side}`, wristBandGeo, matBrass, false));
        wristBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const ventGeo = makeLatheProfile([
                    [0, 0], [0.016 * S, 0], [0.015 * S, 0.048 * S], [0.022 * S, 0.054 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]
                ], 10);
                const pVent = makeMesh(`pauldron_steam_vent_${side}`, ventGeo, matIron, false);
                pVent.position.set(sgn * (pW * 0.24), 0.045 * S, -0.025 * S);
                pVent.rotation.z = -sgn * 0.28;
                pPivot.add(pVent);
                ventGeo.dispose();
            }
        }
    }

    // 7. Skinned Legs & Buckled Alchemist Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVest, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // 8. Standard & Role-Extended Hardware Sockets + Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + 0.145 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    const pouchSlotPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.50, 0.016 * S);
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchSlotPos[0], L.torsoLocalY + pouchSlotPos[1], pouchSlotPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.shoulderLocalY + 0.085 * S), -0.015 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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