// Asset: inquisitor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Vinyl Chibi Inquisitor with wide-brim hat/cowl options, layered cuirass, bandolier, reliquary core, and skinned cape

export const meta = {
    id: 'inquisitor',
    name: 'Inquisitor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'inquisitor', 'paladin', 'gothic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_order', options: ['crimson_order', 'obsidian_judge', 'ivory_templar'] },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'wide_brim_hat', options: ['wide_brim_hat', 'cowl_hood', 'bare_head'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Inquisitor', values: { colorway: 'crimson_order', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'wide_brim_hat', hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Confessor', values: { colorway: 'obsidian_judge', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_head', hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templar', values: { colorway: 'ivory_templar', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'wide_brim_hat', hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Vigil', values: { colorway: 'obsidian_judge', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'cowl_hood', hasCape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hooded Arbiter', values: { colorway: 'ivory_templar', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'cowl_hood', hasCape: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['inquisitor_flintlock_pistol', 'silver_witchhunter_rapier', 'sanctified_relic_lantern', 'gothic_cathedral_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeCurvedPatch, makeSubdividedSheet, makeTaperedTube, bakeConvexEdgeHighlight,
        makeVinylHead, makeHoodShell, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_order', 'obsidian_judge', 'ivory_templar'], 'crimson_order');
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['wide_brim_hat', 'cowl_hood', 'bare_head'], 'wide_brim_hat');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, buildWidth, pauldronsTier, headgearStyle, hasCape, nightMode, scale: S });

    const PALETTES = {
        crimson_order: {
            coat: '#8E2430', cape: '#6E1823', under: '#2B2F38', leather: '#4A3122',
            metal: '#444B56', brass: '#D4A24C', skin: '#F4C6A8', hair: '#2A2D36',
            tabard: '#EFE5D1', gem: '#FF9E2C', eye: '#D97724', plume: '#C93B4B'
        },
        obsidian_judge: {
            coat: '#2A303C', cape: '#1F242E', under: '#1C1F26', leather: '#3B2A20',
            metal: '#5A6472', brass: '#C8A45D', skin: '#ECC0A4', hair: '#252830',
            tabard: '#C8BFA8', gem: '#00E5FF', eye: '#2CC5E8', plume: '#4A5D7A'
        },
        ivory_templar: {
            coat: '#E5DCCB', cape: '#9B2B39', under: '#363B46', leather: '#5A3A22',
            metal: '#B8C4D0', brass: '#DFAD4A', skin: '#F5C9AD', hair: '#543D2C',
            tabard: '#9B2B39', gem: '#FF3B6B', eye: '#C84B31', plume: '#E6B84C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_order;

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        pauldronsTier, hasCape
    });

    const matSkin = makeMat('mat_inq_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_inq_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0, transparent: true, opacity: 0.34, depthWrite: false });
    const matCoat = makeMat('mat_inq_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_inq_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matTabard = makeMat('mat_inq_tabard', 'cloth_accent', { color: pal.tabard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matUnder = makeMat('mat_inq_under', 'primary_surface', { color: pal.under, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_inq_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_inq_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_inq_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matHair = makeMat('mat_inq_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_inq_sole', 'secondary_trim', { color: '#262A32', roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matPlume = makeMat('mat_inq_plume', 'cloth_accent', { color: pal.plume, roughness: 0.76, metalness: 0.02 });
    const matGlass = makeMat('mat_inq_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide });
    const matGem = makeMat('mat_inq_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.32, nightEmissive: pal.gem, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const sealDecalMat = makeCanvasDecal('mat_inq_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2A1D18';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.strokeStyle = pal.gem;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.65);
        ctx.lineTo(cx, cy + r * 0.65);
        ctx.moveTo(cx - r * 0.48, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.16);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.16, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35 });

    const tabardDecalMat = makeCanvasDecal('mat_inq_tabard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(cx - w * 0.05, h * 0.22, w * 0.10, h * 0.52);
        ctx.fillRect(cx - w * 0.24, h * 0.34, w * 0.48, h * 0.09);
        ctx.fillStyle = pal.gem;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.26);
        ctx.lineTo(cx + w * 0.09, h * 0.385);
        ctx.lineTo(cx, h * 0.51);
        ctx.lineTo(cx - w * 0.09, h * 0.385);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 384, roughness: 0.78, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_order;
        if (matByName.mat_inq_coat) matByName.mat_inq_coat.color.set(p.coat);
        if (matByName.mat_inq_cape) matByName.mat_inq_cape.color.set(p.cape);
        if (matByName.mat_inq_tabard) matByName.mat_inq_tabard.color.set(p.tabard);
        if (matByName.mat_inq_under) matByName.mat_inq_under.color.set(p.under);
        if (matByName.mat_inq_leather) matByName.mat_inq_leather.color.set(p.leather);
        if (matByName.mat_inq_metal) matByName.mat_inq_metal.color.set(p.metal);
        if (matByName.mat_inq_brass) matByName.mat_inq_brass.color.set(p.brass);
        if (matByName.mat_inq_plume) matByName.mat_inq_plume.color.set(p.plume);
        if (matByName.mat_inq_gem) {
            matByName.mat_inq_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_inq_gem, p.gem, 0.32);
            setNightEmissive(matByName.mat_inq_gem, p.gem, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('inquisitor_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.015 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inquisitor_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('inquisitor_cuirass', cuirassGeo, matMetal));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const sealOctPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        sealOctPts.push([Math.cos(a) * 0.040 * S, Math.sin(a) * 0.040 * S]);
    }
    const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0, 0.004 * S);
    const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealOctPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const sealBoss = makeMesh('chest_seal_boss', sealGeo, matBrass);
    sealBoss.position.set(sealPos[0], trunk.toUpperTorsoY(sealPos[1]), sealPos[2]);
    trunk.upperTorsoHost.add(sealBoss);
    sealGeo.dispose();
    mountSurfaceDecal('chest_seal_decal', sealBoss, sealDecalMat, [0.062 * S, 0.062 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [sealPos[0], trunk.toUpperTorsoY(sealPos[1] - 0.062 * S), sealPos[2] + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const coreFrameGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.020 * S, 0.006 * S, 2, 2.5);
    corePivot.add(makeMesh('reliquary_core_frame', coreFrameGeo, matBrass));
    coreFrameGeo.dispose();
    const coreGemGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.024 * S, 0.007 * S, 2, 2.2);
    const coreGem = makeMesh('reliquary_core_gem', coreGemGeo, matGem, false);
    coreGem.position.set(0, 0, 0.005 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('inquisitor_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.060 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_buckle_frame', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('inquisitor_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const ang = 0.25 - i * 0.52;
        const yClasp = L.torsoH * (0.64 - i * 0.22);
        const cPos = torsoSpec.evalOuterSurfaceAt(yClasp, ang, 0.014 * S);
        const cGeo = makeRoundedBox(0.022 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        const cMesh = makeMesh(`bandolier_clasp_${i + 1}`, cGeo, matBrass);
        cMesh.position.set(cPos[0], cPos[1], cPos[2]);
        cMesh.rotation.set(0, ang, -0.45);
        trunk.torsoPivot.add(cMesh);
        cGeo.dispose();
    }

    const leftHipPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.52, 0.010 * S);
    const tomeGeo = makeRoundedBox(0.044 * S, 0.115 * S, 0.086 * S, 0.008 * S, 2, 2.4);
    const tomeMesh = makeMesh('hip_tome_case', tomeGeo, matLeather);
    tomeMesh.position.set(leftHipPos[0] + 0.010 * S, leftHipPos[1] - 0.045 * S, leftHipPos[2]);
    tomeMesh.rotation.set(0.08, 0, -0.14);
    trunk.torsoPivot.add(tomeMesh);
    tomeGeo.dispose();

    const tomeClaspGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    const tomeClasp = makeMesh('hip_tome_clasp', tomeClaspGeo, matBrass);
    tomeClasp.position.set(leftHipPos[0] + 0.012 * S, leftHipPos[1] - 0.045 * S, leftHipPos[2] + 0.034 * S);
    trunk.torsoPivot.add(tomeClasp);
    tomeClaspGeo.dispose();

    const rightHipPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.48, 0.010 * S);
    const rVial = 0.018 * S;
    const vialGeo = makeLatheProfile([[0, 0], [rVial, 0.005 * S], [rVial, 0.060 * S], [rVial * 0.55, 0.078 * S], [0, 0.082 * S]], 12);
    const vialMesh = makeMesh('hip_sanctified_vial', vialGeo, matGlass, false);
    vialMesh.position.set(rightHipPos[0] - 0.008 * S, rightHipPos[1] - 0.068 * S, rightHipPos[2]);
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const vialLiquidGeo = makeLatheProfile([[0, 0.008 * S], [rVial * 0.72, 0.012 * S], [rVial * 0.72, 0.048 * S], [0, 0.052 * S]], 10);
    const vialLiquid = makeMesh('hip_vial_elixir', vialLiquidGeo, matGem, false);
    vialLiquid.position.set(rightHipPos[0] - 0.008 * S, rightHipPos[1] - 0.068 * S, rightHipPos[2]);
    trunk.torsoPivot.add(vialLiquid);
    vialLiquidGeo.dispose();

    const vialCapGeo = makeLatheProfile([[0, 0.072 * S], [rVial * 0.72, 0.072 * S], [rVial * 0.72, 0.092 * S], [0, 0.095 * S]], 10);
    const vialCap = makeMesh('hip_vial_cap', vialCapGeo, matBrass);
    vialCap.position.set(rightHipPos[0] - 0.008 * S, rightHipPos[1] - 0.068 * S, rightHipPos[2]);
    trunk.torsoPivot.add(vialCap);
    vialCapGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.004 * S);
    const backCrestGeo = makeRoundedBox(0.115 * S, 0.135 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const backCrest = makeMesh('back_reliquary_plate', backCrestGeo, matMetal);
    backCrest.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const backGemGeo = makeRoundedBox(0.030 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.3);
    const backGem = makeMesh('back_reliquary_gem', backGemGeo, matGem, false);
    backGem.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.016 * S);
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const tabardPivot = mountPivotAtLocal('tabard_pivot', trunk.hipsPivot, [0, 0.055 * S, pelvisD * 0.5 + 0.014 * S], {
        role: 'cloth_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 16] }
    });
    const tabardGeo = makeSubdividedSheet(0.135 * S, 0.29 * S, 0.010 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.08, curveZ: 0.018 * S, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('inquisitor_tabard', tabardGeo, matTabard));
    tabardPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('tabard_emblem_decal', tabardMesh, tabardDecalMat, [0.105 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rCollar = 0.088 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 0.84, 0], [rCollar * 0.94, 0.032 * S],
        [rCollar * 1.12, 0.072 * S], [rCollar * 0.96, 0.078 * S],
        [rCollar * 0.72, 0.025 * S], [0, 0.025 * S]
    ], 18);
    const collarMesh = makeMesh('inquisitor_high_collar', collarGeo, matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('inquisitor_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * L.headH, 0.022 * L.headH, 0.008 * L.headH, 0.004 * L.headH, 1, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hairUnderHelm = headgearStyle !== 'bare_head';
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: hairUnderHelm, hasAhoge: !hairUnderHelm });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'wide_brim_hat') {
        const hatGroup = makeGroup('inquisitor_hat_group');
        hatGroup.position.set(0, L.headH * 0.80, -0.008 * S);
        hatGroup.rotation.set(-0.06, 0.04, -0.07);
        trunk.headPivot.add(hatGroup);

        const rHatBrim = L.headRx * 1.66;
        const rHatCrown = L.headRx * 0.94;
        const brimGeo = makeLatheProfile([
            [0, 0], [rHatBrim * 0.72, -0.006 * S], [rHatBrim, 0.008 * S],
            [rHatBrim * 0.98, 0.024 * S], [rHatCrown * 1.02, 0.032 * S], [0, 0.032 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('hat_wide_brim', brimGeo, matLeather)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.018 * S], [rHatCrown * 1.02, 0.020 * S], [rHatCrown * 0.92, 0.14 * S],
            [rHatCrown * 0.78, 0.24 * S], [rHatCrown * 0.72, 0.265 * S], [0, 0.272 * S]
        ], 20);
        hatGroup.add(markNamedPart(makeMesh('hat_tall_crown', crownGeo, matLeather)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.024 * S], [rHatCrown * 1.045, 0.026 * S], [rHatCrown * 1.01, 0.078 * S], [0, 0.078 * S]
        ], 20);
        hatGroup.add(makeMesh('hat_cloth_band', bandGeo, matCoat));
        bandGeo.dispose();

        const hatBuckleGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
        const hatBuckle = makeMesh('hat_front_buckle', hatBuckleGeo, matBrass);
        hatBuckle.position.set(0, 0.054 * S, rHatCrown * 1.02);
        hatGroup.add(hatBuckle);
        hatBuckleGeo.dispose();

        const plumeGeo = makeTaperedTube([
            [rHatCrown * 0.96, 0.052 * S, 0.02 * S],
            [rHatCrown * 1.18, 0.16 * S, -0.04 * S],
            [rHatCrown * 1.12, 0.27 * S, -0.14 * S],
            [rHatCrown * 0.94, 0.30 * S, -0.22 * S]
        ], [0.008 * S, 0.024 * S, 0.020 * S, 0.005 * S], 12, 8, { profile: 'ribbon', aspect: 2.2, normalHint: [1, 0, 0] });
        hatGroup.add(makeMesh('hat_side_plume', plumeGeo, matPlume));
        plumeGeo.dispose();
    } else if (headgearStyle === 'cowl_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 52, browPeak: 0.036 * S, browOverhang: 0.028 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('inquisitor_cowl_hood', hoodGeo, matCoat));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    const limScale = roleProfile.limitsScale ?? 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.62, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.010 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_band_${side}`, sleeveCuffGeo, matLeather));
        sleeveCuffGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.007 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matMetal));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.22, clearance: 0.019 * S, flareTop: 0.016 * S, flareBot: 0.014 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, cuffTrimGeo, matBrass));
        cuffTrimGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.76, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_ridge_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            pRim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.105 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.105 * S), { oval: 0.70 }), 0.12);
                const subMesh = makeMesh(`pauldron_lame_${side}`, subGeo, matCoat);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.54);
                subMesh.position.set(sgn * (pW * 0.48), -0.022 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnder, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-Math.round(38 * limScale), Math.round(32 * limScale)], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.42, clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_greave_${side}`, greaveGeo, matMetal));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S,
            claspMat: matBrass, shoulderStrap: true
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.07 * S, 0.06 * S, 0.07 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_inquisitor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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