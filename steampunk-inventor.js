// Asset: steampunk_inventor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Victorian steampunk inventor with open-front coat, brass goggles/top-hat variants,
// diagonal aether bandolier, articulated pauldrons, wrist chronometer, and dorsal clockwork boiler pack.

export const meta = {
    id: 'steampunk_inventor',
    name: 'Steampunk Inventor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'steampunk', 'inventor', 'victorian', 'clockwork', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_atelier', options: ['brass_atelier', 'clockwork_cobalt', 'aether_alchemist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.90, max: 1.18, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'goggle_tophat', options: ['goggle_tophat', 'brow_goggles', 'aviator_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass Atelier',
            values: { colorway: 'brass_atelier', accentColor: '', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'goggle_tophat', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Tinker',
            values: { colorway: 'brass_atelier', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'brow_goggles', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Artificer',
            values: { colorway: 'clockwork_cobalt', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'goggle_tophat', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aether Nightshift',
            values: { colorway: 'aether_alchemist', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'aviator_cap', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Machinist',
            values: { colorway: 'clockwork_cobalt', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'brow_goggles', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['clockwork_aether_wrench', 'brass_steam_jetpack', 'victorian_tinker_workbench', 'brass_pressure_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile,
        makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, attachCenteredSpinMesh,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_atelier', 'clockwork_cobalt', 'aether_alchemist'], 'brass_atelier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['goggle_tophat', 'brow_goggles', 'aviator_cap'], 'goggle_tophat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        brass_atelier: {
            coat: '#6E352C', shirt: '#EDE2CE', leather: '#4E311E', brass: '#D4A24C',
            copper: '#B86B43', iron: '#3A414A', skin: '#F4C6A8', hair: '#3A261C',
            blush: '#FF8A80', glass: '#7CE0F4', core: '#FF9E2C'
        },
        clockwork_cobalt: {
            coat: '#2C4364', shirt: '#F0E8D8', leather: '#333036', brass: '#D8A94F',
            copper: '#9E6E52', iron: '#343B46', skin: '#F2C2A2', hair: '#262A34',
            blush: '#F48A82', glass: '#8FD3F4', core: '#00E5FF'
        },
        aether_alchemist: {
            coat: '#2E5A47', shirt: '#EFE5CE', leather: '#4A2F20', brass: '#DDA748',
            copper: '#B5673E', iron: '#323A3E', skin: '#F4C6A8', hair: '#5A3222',
            blush: '#FF8A80', glass: '#7AECC4', core: '#2CEAA3'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.brass_atelier;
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
        pelvisD: 0.21 * S,
        packDepth: 0.11 * S,
        packW: 0.24 * S * buildWidth,
        packH: 0.26 * S
    });

    const matSkin = makeMat('mat_inv_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_inv_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0, transparent: true, opacity: 0.42 });
    const matCoat = makeMat('mat_inv_coat', 'cloth_accent', { color: pal.coat, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_inv_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_inv_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_inv_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matCopper = makeMat('mat_inv_copper', 'metal_hardware', { color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.25 });
    const matIron = makeMat('mat_inv_iron', 'secondary_trim', { color: pal.iron, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72 });
    const matHair = makeMat('mat_inv_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_inv_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCore = makeMat('mat_inv_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_pressure_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A2B1D';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const rIn = i % 2 === 0 ? r * 0.68 : r * 0.78;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E2620';
            ctx2d.lineWidth = i % 2 === 0 ? w * 0.025 : w * 0.014;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx2d.lineTo(cx + Math.cos(a) * (r * 0.90), cy + Math.sin(a) * (r * 0.90));
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r * 0.12, cy + r * 0.08);
        ctx2d.lineTo(cx + r * 0.56, cy - r * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A2B1D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#4A3828';
        ctx2d.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.56, r * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFD08A', nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_atelier;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_inv_coat) matByName.mat_inv_coat.color.set(p.coat);
        if (matByName.mat_inv_shirt) matByName.mat_inv_shirt.color.set(p.shirt);
        if (matByName.mat_inv_leather) matByName.mat_inv_leather.color.set(p.leather);
        if (matByName.mat_inv_brass) matByName.mat_inv_brass.color.set(p.brass);
        if (matByName.mat_inv_copper) matByName.mat_inv_copper.color.set(p.copper);
        if (matByName.mat_inv_iron) matByName.mat_inv_iron.color.set(p.iron);
        if (matByName.mat_inv_hair) matByName.mat_inv_hair.color.set(p.hair);
        if (matByName.mat_inv_glass) {
            matByName.mat_inv_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_inv_glass, c, 0.08);
            setNightEmissive(matByName.mat_inv_glass, c, 0.45);
        }
        if (matByName.mat_inv_core) {
            matByName.mat_inv_core.color.set(c);
            setDayEmissive(matByName.mat_inv_core, c, 0.35);
            setNightEmissive(matByName.mat_inv_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('inv_torso_shirt', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const waistcoatGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, L.torsoH * 0.86, { clearance: 0.006 * S, thickness: 0.010 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inv_waistcoat', waistcoatGeo, matLeather)));
    waistcoatGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.015 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.018 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inv_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const bY = L.torsoH * (0.34 + i * 0.17);
        const bPos = torsoSpec.evalOuterSurfaceAt(bY, 0, 0.003 * S);
        const btn = makeMesh(`waistcoat_btn_${i}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.008 * S, 8), matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inv_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.14);
    const buckle = makeMesh('inv_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleCore = makeMesh('inv_buckle_gem', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 10), matCore, false);
    buckleCore.rotation.x = Math.PI * 0.5;
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleCore);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.065 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_tool_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.y = 0.25;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(0.026 * S, 0.012 * S, 0);
    hipPouch.add(pouchClasp);

    const fobPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.25, 0.010 * S);
    const fobChain = makeMesh('pocket_watch_fob_r', makeLatheProfile([[0, -0.024 * S], [0.022 * S, -0.018 * S], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0, 0.024 * S]], 12), matBrass, false);
    fobChain.position.set(fobPos[0], fobPos[1], fobPos[2]);
    fobChain.rotation.z = Math.PI * 0.5;
    trunk.torsoPivot.add(fobChain);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.040 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('aether_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const vY = L.torsoH * (0.64 - i * 0.16);
        const vAng = 0.24 - i * 0.42;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.026 * S);
        const vialGroup = makeMesh(`bandolier_vial_${i}`, makeLatheProfile([
            [0, -0.028 * S], [0.013 * S, -0.024 * S], [0.013 * S, 0.018 * S], [0.009 * S, 0.026 * S], [0, 0.028 * S]
        ], 10), matCore, false);
        vialGroup.position.set(vPos[0], vPos[1], vPos[2]);
        vialGroup.rotation.set(0, vAng * 0.6, -0.58);
        trunk.torsoPivot.add(vialGroup);
        const vCap = makeMesh(`bandolier_vial_cap_${i}`, makeLatheProfile([
            [0, 0.016 * S], [0.015 * S, 0.017 * S], [0.015 * S, 0.030 * S], [0, 0.031 * S]
        ], 10), matBrass, false);
        vialGroup.add(vCap);
    }

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 40], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(L.torsoW * 0.92, 0.34 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('inv_coattail', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.025 * S], [0.072 * S, -0.024 * S], [0.084 * S, 0.010 * S], [0.076 * S, 0.030 * S], [0.060 * S, 0.028 * S], [0, 0.022 * S]
    ], lodSeg(18, 12));
    const collarMesh = makeMesh('victorian_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const cravatMesh = makeMesh('cravat_knot', makeRoundedBox(0.044 * S, 0.055 * S, 0.026 * S, 0.010 * S, 2, 2.4), matBrass, false);
    cravatMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), L.torsoD * 0.44);
    trunk.upperTorsoHost.add(cravatMesh);

    const headMesh = markNamedPart(makeMesh('inv_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matBlush, false);
        blushMesh.scale.set(1.3, 0.72, 0.35);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'brow_goggles',
        underHelmet: headgearStyle === 'aviator_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const goggleHost = new THREE.Group();
    goggleHost.name = 'inventor_goggles_group';
    const rLens = 0.044 * S;
    const goggleSep = 0.056 * S;
    for (const sgn of [-1, 1]) {
        const rimGeo = makeLatheProfile([
            [0, -0.012 * S], [rLens * 1.12, -0.012 * S], [rLens * 1.16, 0.018 * S], [rLens * 0.96, 0.024 * S], [0, 0.020 * S]
        ], lodSeg(16, 12));
        const rimMesh = makeMesh(`goggle_housing_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass);
        rimMesh.rotation.x = Math.PI * 0.5;
        rimMesh.position.set(sgn * goggleSep, 0, 0);
        goggleHost.add(rimMesh);
        rimGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0.010 * S], [rLens * 0.88, 0.012 * S], [rLens * 0.72, 0.024 * S], [0, 0.028 * S]
        ], lodSeg(14, 10));
        const lensMesh = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
        lensMesh.rotation.x = Math.PI * 0.5;
        lensMesh.position.set(sgn * goggleSep, 0, 0);
        goggleHost.add(lensMesh);
        lensGeo.dispose();
    }
    const bridgeMesh = makeMesh('goggle_bridge', makeRoundedBox(goggleSep * 0.85, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4), matCopper, false);
    bridgeMesh.position.set(0, 0.004 * S, 0.004 * S);
    goggleHost.add(bridgeMesh);

    const loupeMesh = makeMesh('goggle_loupe_r', makeLatheProfile([
        [0, 0], [0.024 * S, 0.002 * S], [0.026 * S, 0.022 * S], [0.020 * S, 0.026 * S], [0, 0.024 * S]
    ], 12), matCopper, false);
    loupeMesh.rotation.x = Math.PI * 0.5;
    loupeMesh.position.set(-goggleSep - 0.016 * S, -0.018 * S, 0.016 * S);
    goggleHost.add(loupeMesh);

    if (headgearStyle === 'goggle_tophat') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'victorian_tophat';
        hatGroup.position.set(0.014 * S, L.headH * 0.85, -0.008 * S);
        hatGroup.rotation.set(-0.08, 0.06, -0.10);
        trunk.headPivot.add(hatGroup);

        const hatGeo = makeLatheProfile([
            [0, -0.014 * S], [0.235 * S, -0.012 * S], [0.245 * S, 0.004 * S], [0.168 * S, 0.016 * S],
            [0.164 * S, 0.085 * S], [0.186 * S, 0.215 * S], [0.172 * S, 0.232 * S], [0, 0.236 * S]
        ], lodSeg(24, 16));
        hatGroup.add(markNamedPart(makeMesh('tophat_body', hatGeo, matLeather)));
        hatGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.016 * S], [0.174 * S, 0.018 * S], [0.174 * S, 0.056 * S], [0, 0.058 * S]
        ], lodSeg(20, 14));
        hatGroup.add(makeMesh('tophat_band', bandGeo, matCoat));
        bandGeo.dispose();

        const hatCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.036 * S, 0.024 * S, 0.45), 0.010 * S, 0.002 * S, { axis: 'z' }), 0.14);
        const hatCog = makeMesh('tophat_cog_emblem', hatCogGeo, matBrass, false);
        hatCog.position.set(0.168 * S, 0.072 * S, 0.052 * S);
        hatCog.rotation.y = Math.PI * 0.42;
        hatGroup.add(hatCog);
        hatCogGeo.dispose();

        goggleHost.position.set(0, 0.062 * S, 0.164 * S);
        goggleHost.rotation.x = -0.08;
        hatGroup.add(goggleHost);
    } else if (headgearStyle === 'aviator_cap') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'open_face', expand: 1.07, crownExpand: 1.08, wallThick: 0.014 * S, faceOpenHalfWDeg: 62
        });
        const capMesh = markNamedPart(makeMesh('aviator_leather_cap', capGeo, matLeather));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.024 * S);
            const earCup = makeMesh(`aviator_earcup_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([
                [0, -0.012 * S], [0.044 * S, -0.010 * S], [0.040 * S, 0.014 * S], [0, 0.018 * S]
            ], 12), matBrass, false);
            earCup.rotation.z = -sgn * Math.PI * 0.5;
            earCup.position.set(earPt[0], earPt[1] + L.headH * 0.46, earPt[2]);
            trunk.headPivot.add(earCup);
        }
        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S);
        goggleHost.position.set(0, browPt[1] + L.headH * 0.46, browPt[2]);
        goggleHost.rotation.x = -0.26;
        trunk.headPivot.add(goggleHost);
    } else {
        const strapPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -180 + (i / 12) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 20, 0.024 * S);
            strapPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, { tubularSeg: 24, radialSeg: 8, profile: 'strap', aspect: 0.55, closed: true });
        trunk.headPivot.add(makeMesh('goggle_head_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 24, 0.026 * S);
        goggleHost.position.set(0, browPt[1] + L.headH * 0.46, browPt[2]);
        goggleHost.rotation.x = -0.24;
        trunk.headPivot.add(goggleHost);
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

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        if (side === 'l') {
            const rDial = 0.026 * S;
            const chronoGeo = makeLatheProfile([
                [0, -0.008 * S], [rDial * 1.12, -0.008 * S], [rDial * 1.12, 0.010 * S], [rDial * 0.96, 0.014 * S], [0, 0.014 * S]
            ], 14);
            const chronoMesh = markNamedPart(makeMesh('wrist_chronometer_l', chronoGeo, matBrass, false));
            chronoMesh.position.set(0.054 * S, -L.lowerArmLen * 0.48, 0.016 * S);
            chronoMesh.rotation.set(0, 0, -Math.PI * 0.5);
            arm.lowerAttachFrame.add(chronoMesh);
            chronoGeo.dispose();
            mountSurfaceDecal('wrist_chrono_dial', chronoMesh, matGaugeDecal, [rDial * 1.75, rDial * 1.75], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matBrass : matCopper);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const trimGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.088 * S, 0.006 * S, 2, 2.4);
                const trimMesh = makeMesh(`pauldron_vent_${side}`, trimGeo, matIron, false);
                trimMesh.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const packHost = new THREE.Group();
    packHost.name = 'aether_boiler_pack';
    packHost.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.045 * S));
    trunk.upperTorsoHost.add(packHost);

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packDepth, 0.024 * S, 2, 2.3), 0.10);
    const chassisMesh = markNamedPart(makeMesh('boiler_chassis', chassisGeo, matLeather));
    chassisMesh.position.set(0, 0, 0.015 * S);
    packHost.add(chassisMesh);
    chassisGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', packHost, [0, 0.01 * S, -0.052 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const coreChamber = makeMesh('aether_core_orb', makeLatheProfile([
        [0, -0.056 * S], [0.036 * S, -0.046 * S], [0.040 * S, 0], [0.036 * S, 0.046 * S], [0, 0.056 * S]
    ], 14), matCore, false);
    corePivot.add(coreChamber);

    for (const yCap of [-0.060 * S, 0.060 * S]) {
        const capMesh = makeMesh(`core_cap_${yCap > 0 ? 'top' : 'bot'}`, makeLatheProfile([
            [0, -0.012 * S], [0.046 * S, -0.012 * S], [0.046 * S, 0.012 * S], [0, 0.012 * S]
        ], 14), matBrass, false);
        capMesh.position.set(0, yCap + 0.01 * S, -0.052 * S);
        packHost.add(capMesh);
    }

    const gearPivot = mountPivotAtLocal('pack_gear_pivot', packHost, [0.076 * S, -0.035 * S, -0.058 * S], {
        role: 'rotary_gear', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 20, spinAxis: 'z' }
    });
    const rGear = 0.052 * S;
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rGear, rGear * 0.72, 0.46), 0.014 * S, 0.0025 * S, { axis: 'z' }), 0.14);
    const gearMesh = markNamedPart(makeMesh('clockwork_main_gear', gearGeo, matBrass));
    attachCenteredSpinMesh(gearPivot, gearMesh, 'z');
    gearGeo.dispose();

    const rBackDial = 0.034 * S;
    const backGaugeGeo = makeLatheProfile([
        [0, -0.012 * S], [rBackDial * 1.14, -0.012 * S], [rBackDial * 1.14, 0.012 * S], [rBackDial * 0.96, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const backGauge = makeMesh('boiler_pressure_gauge', backGaugeGeo, matBrass, false);
    backGauge.position.set(-0.072 * S, 0.048 * S, -0.054 * S);
    backGauge.rotation.x = -Math.PI * 0.5;
    packHost.add(backGauge);
    backGaugeGeo.dispose();
    mountSurfaceDecal('boiler_gauge_face', backGauge, matGaugeDecal, [rBackDial * 1.75, rBackDial * 1.75], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    if (pauldronsTier >= 2) {
        const rTank = 0.044 * S;
        for (const sgn of [-1, 1]) {
            const tankGeo = makeLatheProfile([
                [0, -0.115 * S], [rTank * 0.85, -0.108 * S], [rTank, -0.085 * S],
                [rTank, 0.085 * S], [rTank * 0.85, 0.108 * S], [0, 0.115 * S]
            ], lodSeg(16, 12));
            const tankMesh = markNamedPart(makeMesh(`boiler_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matCopper));
            tankMesh.position.set(sgn * (L.packW * 0.46), 0.01 * S, -0.025 * S);
            packHost.add(tankMesh);
            tankGeo.dispose();

            const pipeGeo = makeTaperedTube([
                [sgn * (L.packW * 0.46), 0.10 * S, -0.025 * S],
                [sgn * (L.packW * 0.50), 0.18 * S, -0.045 * S],
                [sgn * (L.packW * 0.44), 0.24 * S, -0.075 * S]
            ], [0.016 * S, 0.015 * S, 0.018 * S], { tubularSeg: 12, radialSeg: 10, capEnds: true });
            packHost.add(makeMesh(`steam_exhaust_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
            pipeGeo.dispose();
        }
    }

    if (pauldronsTier === 3) {
        const subGearPivot = mountPivotAtLocal('pack_subgear_pivot', packHost, [-0.072 * S, -0.058 * S, -0.062 * S], {
            role: 'rotary_gear', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z' }
        });
        const rSubGear = 0.032 * S;
        const subGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, rSubGear, rSubGear * 0.68, 0.46), 0.012 * S, 0.002 * S, { axis: 'z' }), 0.14);
        const subGearMesh = makeMesh('clockwork_sub_gear', subGearGeo, matCopper);
        attachCenteredSpinMesh(subGearPivot, subGearMesh, 'z');
        subGearGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.08 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.02 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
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