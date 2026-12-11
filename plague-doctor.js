// Asset: plague_doctor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Victorian Gothic Plague Doctor with sculpted ivory beak mask, brass goggles,
// modular wide-brim hat/deep hood, diagonal alchemical vial bandolier, and dorsal brass distiller pack.

export const meta = {
    id: 'plague_doctor',
    name: 'Plague Doctor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'plague_doctor', 'alchemist', 'victorian_gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_apothecary', options: ['obsidian_apothecary', 'crimson_inquisitor', 'emerald_alchemist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wide_brim_hat', options: ['wide_brim_hat', 'deep_hood', 'hat_and_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Apothecary',
            values: { colorway: 'obsidian_apothecary', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'wide_brim_hat', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Hooded Novice',
            values: { colorway: 'obsidian_apothecary', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'deep_hood', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Inquisitor',
            values: { colorway: 'crimson_inquisitor', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'hat_and_hood', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Alchemist',
            values: { colorway: 'emerald_alchemist', accentColor: '#3FB950', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hat_and_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Quarantine Warden',
            values: { colorway: 'crimson_inquisitor', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'wide_brim_hat', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['apothecary_censer_staff', 'alchemical_vial_satchel', 'plague_lantern_prop', 'gothic_apothecary_shop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSubdividedSheet, makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, bindAutoSkinByAxis,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_apothecary', 'crimson_inquisitor', 'emerald_alchemist'], 'obsidian_apothecary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wide_brim_hat', 'deep_hood', 'hat_and_hood'], 'wide_brim_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        obsidian_apothecary: {
            coat: '#2B303A', leather: '#4B3626', underlay: '#242830', mask: '#E6DEC8',
            brass: '#D4A24C', clothAccent: '#742C38', sole: '#20242B', glow: '#3FB950', cork: '#9A7248'
        },
        crimson_inquisitor: {
            coat: '#3B2329', leather: '#3F2A1E', underlay: '#2A1E22', mask: '#EFE6D5',
            brass: '#E2B456', clothAccent: '#A62D3B', sole: '#241B1E', glow: '#FF9E2C', cork: '#9E764C'
        },
        emerald_alchemist: {
            coat: '#233530', leather: '#4A3828', underlay: '#1D2926', mask: '#DFDACB',
            brass: '#CCA24A', clothAccent: '#2F7254', sole: '#1D2522', glow: '#00E5FF', cork: '#967046'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_apothecary;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hasHat = headgearStyle === 'wide_brim_hat' || headgearStyle === 'hat_and_hood';
    const hasHood = headgearStyle === 'deep_hood' || headgearStyle === 'hat_and_hood';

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
        beakLen: 0.19 * S,
        packW: 0.21 * S,
        packH: 0.25 * S,
        packD: 0.11 * S
    });

    const matCoat = makeMat('mat_doc_coat', 'primary_surface', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_doc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matUnderlay = makeMat('mat_doc_underlay', 'organic_skin', { color: pal.underlay, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matMask = makeMat('mat_doc_mask', 'stone_mineral', { color: pal.mask, roughness: 0.44, metalness: 0.02, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_doc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matAccentCloth = makeMat('mat_doc_cloth_accent', 'cloth_accent', { color: pal.clothAccent, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSole = makeMat('mat_doc_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCork = makeMat('mat_doc_cork', 'wood_natural', { color: pal.cork, roughness: 0.82, metalness: 0.02, microKind: 'cork' });
    const matGlass = makeMat('mat_doc_glass', 'glass_clear', {
        color: '#CFE8F2', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_doc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_doc_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F2E7CF';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2B1C';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.strokeStyle = i >= 9 ? '#B83333' : '#2C231A';
            ctx.lineWidth = i % 3 === 0 ? w * 0.025 : w * 0.012;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#9E2A2B';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2C231A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.46, r * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_apothecary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_doc_coat) matByName.mat_doc_coat.color.set(p.coat);
        if (matByName.mat_doc_leather) matByName.mat_doc_leather.color.set(p.leather);
        if (matByName.mat_doc_underlay) matByName.mat_doc_underlay.color.set(p.underlay);
        if (matByName.mat_doc_mask) matByName.mat_doc_mask.color.set(p.mask);
        if (matByName.mat_doc_brass) matByName.mat_doc_brass.color.set(p.brass);
        if (matByName.mat_doc_cloth_accent) matByName.mat_doc_cloth_accent.color.set(p.clothAccent);
        if (matByName.mat_doc_glow) {
            matByName.mat_doc_glow.color.set(g);
            setDayEmissive(matByName.mat_doc_glow, g, 0.30);
            setNightEmissive(matByName.mat_doc_glow, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('doc_torso', torsoSpec.makeTorsoGeo(), matUnderlay));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 14, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doc_trench_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.64, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    const mantleMesh = markNamedPart(makeMesh('doc_shoulder_mantle', mantleGeo, matLeather));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('doc_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('doc_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const btnY = (0.18 + i * 0.055) * S;
        const btnPos = torsoSpec.evalOuterSurfaceAt(btnY, 0.14, 0.003 * S);
        const btn = makeMesh(`doc_coat_button_${i + 1}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.008 * S, 8), matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(btnPos[0], btnPos[1], btnPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.04 * S],
        [-L.torsoW * 0.38, 0.12 * S, 0.05 * S],
        { mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('doc_vial_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rVial = 0.013 * S;
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [rVial, 0.004 * S], [rVial, 0.048 * S], [rVial * 0.62, 0.056 * S], [rVial * 0.72, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const vialCoreGeo = makeLatheProfile([
        [0, 0.006 * S], [rVial * 0.78, 0.008 * S], [rVial * 0.78, 0.038 * S], [0, 0.038 * S]
    ], 10);
    const vialCorkGeo = new THREE.CylinderGeometry(rVial * 0.52, rVial * 0.44, 0.016 * S, 8);
    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.22;
        const vy = L.torsoH * (0.80 - u * 0.52);
        const vAng = (0.45 - u * 0.90);
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vAng, 0.022 * S);
        const vialGroup = makeGroup(`doc_chest_vial_${i + 1}`);
        vialGroup.position.set(vp[0], vp[1], vp[2]);
        vialGroup.rotation.set(0.10, vAng * 0.5, -0.35);
        vialGroup.add(makeMesh(`doc_vial_glass_${i + 1}`, vialGlassGeo, matGlass, false));
        vialGroup.add(makeMesh(`doc_vial_serum_${i + 1}`, vialCoreGeo, matGlow, false));
        const cork = makeMesh(`doc_vial_cork_${i + 1}`, vialCorkGeo, matCork, false);
        cork.position.y = 0.066 * S;
        vialGroup.add(cork);
        trunk.torsoPivot.add(vialGroup);
    }

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.078 * S, 0.095 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('doc_hip_pouch', pouchGeo, matLeather));
    pouchMesh.position.set(hipPouchPos[0] + 0.012 * S, hipPouchPos[1] - 0.02 * S, hipPouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.48;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('doc_hip_pouch_clasp', makeRoundedBox(0.022 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(hipPouchPos[0] + 0.036 * S, hipPouchPos[1] - 0.015 * S, hipPouchPos[2] + 0.004 * S);
    trunk.torsoPivot.add(pouchClasp);

    for (let i = 0; i < 2; i++) {
        const hvPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * (0.42 + i * 0.14), 0.018 * S);
        const hvGroup = makeGroup(`doc_hip_vial_${i + 1}`);
        hvGroup.position.set(hvPos[0], hvPos[1] - 0.03 * S, hvPos[2]);
        hvGroup.rotation.z = 0.12;
        hvGroup.add(makeMesh(`doc_hip_vial_glass_${i + 1}`, vialGlassGeo, matGlass, false));
        hvGroup.add(makeMesh(`doc_hip_vial_serum_${i + 1}`, vialCoreGeo, matGlow, false));
        trunk.torsoPivot.add(hvGroup);
    }
    vialGlassGeo.dispose();
    vialCoreGeo.dispose();
    vialCorkGeo.dispose();

    const coatTailPivot = makeBonePivot('coat_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.022 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 38], z: [-14, 14] }
    });
    const coatTailGeo = makeSubdividedSheet(L.torsoW * 1.04, 0.40 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.86, bottomWidthRatio: 1.24,
        wrapCurvX: 1.25, curveZ: -0.045 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coatTailRig = bindAutoSkinByAxis('doc_coat_tail', coatTailGeo, matCoat, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: coatTailPivot, ignoreGroundAlign: true
    });
    coatTailRig.mesh.receiveShadow = false;
    coatTailGeo.dispose();

    const packGroup = makeGroup('doc_apothecary_pack');
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), -(L.torsoD * 0.5 + 0.055 * S));
    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4);
    const packBody = markNamedPart(makeMesh('doc_pack_body', packBodyGeo, matLeather));
    packGroup.add(packBody);
    packBodyGeo.dispose();

    const packLidGeo = makeRoundedBox(L.packW * 1.05, 0.042 * S, L.packD * 1.08, 0.014 * S, 2, 2.4);
    const packLid = makeMesh('doc_pack_lid', packLidGeo, matCoat);
    packLid.position.set(0, L.packH * 0.46, 0);
    packGroup.add(packLid);
    packLidGeo.dispose();

    const rTube = 0.026 * S;
    const tubeGlassGeo = makeLatheProfile([
        [0, 0], [rTube, 0.006 * S], [rTube, 0.16 * S], [0, 0.165 * S]
    ], 12);
    const tubeCoreGeo = makeLatheProfile([
        [0, 0.012 * S], [rTube * 0.74, 0.014 * S], [rTube * 0.74, 0.135 * S], [0, 0.138 * S]
    ], 10);
    const tubeCapGeo = new THREE.CylinderGeometry(rTube * 1.12, rTube * 1.12, 0.022 * S, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * (L.packW * 0.34);
        const tz = -(L.packD * 0.46);
        const tg = makeMesh(`doc_pack_tube_glass_${tag}`, tubeGlassGeo, matGlass, false);
        tg.position.set(tx, -L.packH * 0.28, tz);
        packGroup.add(tg);
        const tc = makeMesh(`doc_pack_tube_core_${tag}`, tubeCoreGeo, matGlow, false);
        tc.position.set(tx, -L.packH * 0.28, tz);
        packGroup.add(tc);
        const tCapTop = makeMesh(`doc_pack_tube_cap_top_${tag}`, tubeCapGeo, matBrass, false);
        tCapTop.position.set(tx, -L.packH * 0.28 + 0.162 * S, tz);
        packGroup.add(tCapTop);
        const tCapBot = makeMesh(`doc_pack_tube_cap_bot_${tag}`, tubeCapGeo, matBrass, false);
        tCapBot.position.set(tx, -L.packH * 0.28, tz);
        packGroup.add(tCapBot);
    }
    tubeGlassGeo.dispose();
    tubeCoreGeo.dispose();
    tubeCapGeo.dispose();

    const rGauge = 0.036 * S;
    const gaugeGeo = new THREE.CylinderGeometry(rGauge, rGauge * 1.06, 0.022 * S, 16);
    const gaugeMesh = makeMesh('doc_pack_pressure_gauge', gaugeGeo, matBrass, false);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(0, L.packH * 0.14, -(L.packD * 0.52));
    packGroup.add(gaugeMesh);
    gaugeGeo.dispose();
    mountSurfaceDecal('doc_pack_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045, parent: packGroup
    });

    const ledgerGeo = makeRoundedBox(0.088 * S, 0.115 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const ledgerMesh = makeMesh('doc_medical_ledger', ledgerGeo, matAccentCloth);
    ledgerMesh.position.set(L.packW * 0.36, -L.packH * 0.48, -0.01 * S);
    ledgerMesh.rotation.set(0.08, 0.22, 0.14);
    packGroup.add(ledgerMesh);
    ledgerGeo.dispose();
    trunk.upperTorsoHost.add(packGroup);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matUnderlay);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.088 * S, 0.012 * S], [0.102 * S, 0.068 * S],
        [0.086 * S, 0.072 * S], [0.064 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('doc_high_collar', collarGeo, matAccentCloth));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('doc_head', makeVinylHead(L.headH, 20), matUnderlay));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const headOriginY = L.headH * 0.46;
    const facePlateGeo = makeCurvedPatch(L.headRx * 1.48, L.headH * 0.56, 0.018 * S, 2.6 / Math.max(0.1, L.headRx * 1.48), 1.4 / Math.max(0.1, L.headH * 0.56), { segX: 12, segY: 10, oval: 0.85 });
    const facePlate = markNamedPart(makeMesh('doc_mask_faceplate', facePlateGeo, matMask));
    facePlate.position.set(0, headOriginY - 0.012 * S, L.headRz * 0.96);
    trunk.headPivot.add(facePlate);
    facePlateGeo.dispose();

    const beakProfile = [
        [0, 1.0], [0.76, 0.36], [0.92, -0.35], [0.46, -0.92],
        [0, -1.0], [-0.46, -0.92], [-0.92, -0.35], [-0.76, 0.36]
    ];
    const beakPath = [
        [0, -0.014 * S, L.headRz * 0.70],
        [0, -0.020 * S, L.headRz * 1.04],
        [0, -0.038 * S, L.headRz + L.beakLen * 0.50],
        [0, -0.068 * S, L.headRz + L.beakLen * 0.84],
        [0, -0.092 * S, L.headRz + L.beakLen]
    ];
    const beakGeo = makeLoftSurface(beakPath, [
        { t: 0.00, profile: beakProfile, scaleX: 0.082 * S, scaleY: 0.074 * S },
        { t: 0.28, profile: beakProfile, scaleX: 0.068 * S, scaleY: 0.062 * S },
        { t: 0.62, profile: beakProfile, scaleX: 0.044 * S, scaleY: 0.042 * S },
        { t: 0.88, profile: beakProfile, scaleX: 0.020 * S, scaleY: 0.022 * S },
        { t: 1.00, profile: beakProfile, scaleX: 0.008 * S, scaleY: 0.009 * S }
    ], { tubularSeg: 14, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const beakMesh = markNamedPart(makeMesh('doc_plague_beak', beakGeo, matMask));
    beakMesh.position.set(0, headOriginY, 0);
    trunk.headPivot.add(beakMesh);
    beakGeo.dispose();

    const beakBridgeGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.085 * S, 0.005 * S, 2, 2.4);
    const beakBridge = makeMesh('doc_beak_brass_spine', beakBridgeGeo, matBrass, false);
    beakBridge.position.set(0, headOriginY + 0.026 * S, L.headRz + 0.042 * S);
    beakBridge.rotation.x = 0.24;
    trunk.headPivot.add(beakBridge);
    beakBridgeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`doc_beak_vent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.016 * S, 0.036 * S, 0.003 * S, 2, 2.4), matBrass, false);
        vent.position.set(sgn * 0.038 * S, headOriginY - 0.042 * S, L.headRz + 0.075 * S);
        vent.rotation.set(0.22, sgn * 0.34, 0);
        trunk.headPivot.add(vent);
    }

    const rEye = 0.074 * L.headH;
    const goggleBezelGeo = new THREE.TorusGeometry(rEye * 1.18, 0.009 * S, 10, 18);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: glowHex, scleraColor: '#1E252A',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: 0.006 * S });
        const bezel = makeMesh(`doc_goggle_bezel_${tag}`, goggleBezelGeo, matBrass, false);
        snapToSurface(bezel, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: 0.014 * S });
    }
    goggleBezelGeo.dispose();

    const strapPts = [];
    for (let i = 0; i <= 8; i++) {
        const az = -180 + i * 45;
        strapPts.push(evalVinylHeadPoint(L.headH, az, -2, 0.010 * S));
    }
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 20, 6, { profile: 'strap', aspect: 1.8, closed: true });
    const strapMesh = makeMesh('doc_mask_headstrap', strapGeo, matLeather, false);
    strapMesh.position.set(0, headOriginY, 0);
    trunk.headPivot.add(strapMesh);
    strapGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matUnderlay }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'none'
    });

    if (hasHood) {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.024 * S, browOverhang: 0.028 * S,
            expand: 1.08, crownExpand: 1.10, neckDrapeDrop: 0.05 * S
        });
        const hoodMesh = markNamedPart(makeMesh('doc_deep_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, headOriginY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    if (hasHat) {
        const hatGroup = makeGroup('doc_wide_brim_hat');
        hatGroup.position.set(0, headOriginY + L.headH * 0.28, -0.008 * S);
        hatGroup.rotation.set(-0.06, 0, 0.055);
        const rBrim = 0.305 * S;
        const rCrown = 0.168 * S;
        const brimGeo = makeLatheProfile([
            [0, 0.004 * S], [rCrown * 0.92, 0.002 * S], [rBrim * 0.78, -0.008 * S],
            [rBrim, 0.006 * S], [rBrim, 0.018 * S], [rBrim * 0.78, 0.008 * S],
            [rCrown * 0.92, 0.020 * S], [0, 0.020 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('doc_hat_brim', brimGeo, matLeather)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.012 * S], [rCrown, 0.012 * S], [rCrown * 0.96, 0.068 * S],
            [rCrown * 0.86, 0.142 * S], [rCrown * 0.78, 0.152 * S], [0, 0.155 * S]
        ], 20);
        hatGroup.add(markNamedPart(makeMesh('doc_hat_crown', crownGeo, matLeather)));
        crownGeo.dispose();

        const hatBandGeo = makeLatheProfile([
            [0, 0.018 * S], [rCrown * 1.03, 0.018 * S], [rCrown * 1.01, 0.056 * S], [0, 0.056 * S]
        ], 20);
        hatGroup.add(makeMesh('doc_hat_band', hatBandGeo, matAccentCloth, false));
        hatBandGeo.dispose();

        const hatBuckle = makeMesh('doc_hat_buckle', makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matBrass, false);
        hatBuckle.position.set(rCrown * 0.98, 0.038 * S, 0.042 * S);
        hatBuckle.rotation.y = Math.PI * 0.42;
        hatGroup.add(hatBuckle);

        const plumeGeo = makeFeatherGeo(0.14 * S, 0.038 * S, 0.008 * S, { side: 'l', droop: 0.024 * S, curveX: 0.018 * S, style: 'avian_organic' });
        const plumeMesh = makeMesh('doc_hat_plume', plumeGeo, matAccentCloth, false);
        plumeMesh.position.set(rCrown * 0.94, 0.048 * S, 0.025 * S);
        plumeMesh.rotation.set(-0.95, 0.48, -0.35);
        hatGroup.add(plumeMesh);
        plumeGeo.dispose();

        trunk.headPivot.add(hatGroup);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`doc_gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const cuffBuckle = makeMesh(`doc_cuff_buckle_${side}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4), matBrass, false);
        cuffBuckle.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.42, 0.012 * S);
        arm.lowerAttachFrame.add(cuffBuckle);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.115 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }),
                0.12
            );
            const pMat = pauldronsTier >= 3 ? matBrass : matLeather;
            const pMesh = makeMesh(`doc_pauldron_${side}`, pGeo, pMat);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const stud = makeMesh(`doc_pauldron_stud_${side}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8), matAccentCloth, false);
                stud.position.set(sgn * (pW * 0.40), 0.034 * S, 0.012 * S);
                pPivot.add(stud);
            }
        }
    }

    const legLimitsScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnderlay, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [Math.round(-36 * legLimitsScale), Math.round(36 * legLimitsScale)], z: side === 'l' ? [-12, 24] : [-24, 12] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSole, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + L.packD)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_plague_doctor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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