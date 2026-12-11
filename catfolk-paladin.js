// Asset: catfolk_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Catfolk Paladin with articulated feline ears, skinned tail, layered plate armor, heraldic tabard, and flowing cape.

export const meta = {
    id: 'catfolk_paladin',
    name: 'Catfolk Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'paladin', 'knight', 'catfolk', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_oath', options: ['sun_oath', 'silver_dawn', 'obsidian_vow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'open_helm', 'crown_crest'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Oath Paladin',
            values: { colorway: 'sun_oath', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Tabby',
            values: { colorway: 'sun_oath', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'circlet', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Templar',
            values: { colorway: 'silver_dawn', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'crown_crest', hasCape: true, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Vigil',
            values: { colorway: 'obsidian_vow', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Sentinel',
            values: { colorway: 'silver_dawn', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sun_oath_greatsword', 'paladin_kite_shield', 'holy_reliquary_lantern', 'cathedral_sanctuary_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeBonePivot,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_oath', 'silver_dawn', 'obsidian_vow'], 'sun_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'open_helm', 'crown_crest'], 'circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        sun_oath: {
            steel: '#CBD4DF', brass: '#D8A748', cloth: '#FFF4E2', cape: '#C93B4B',
            leather: '#5E3B24', fur: '#E3A76F', furTip: '#FFF2DC', innerEar: '#F2A29B',
            hair: '#8A4E24', dark: '#363C46', gem: '#FFAE2B'
        },
        silver_dawn: {
            steel: '#DCE4EE', brass: '#E2B857', cloth: '#EDF4FA', cape: '#2F6FD6',
            leather: '#4B3A32', fur: '#CFC7BE', furTip: '#F7F4EF', innerEar: '#ECA4A0',
            hair: '#4A515E', dark: '#2E3440', gem: '#4CC9F0'
        },
        obsidian_vow: {
            steel: '#444C5C', brass: '#C9963E', cloth: '#2D3442', cape: '#6A2844',
            leather: '#28232A', fur: '#525866', furTip: '#B8C2D0', innerEar: '#C98A8E',
            hair: '#262A34', dark: '#1F242E', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sun_oath;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        pelvisD: 0.215 * S,
        tailLength: 0.44 * S
    });

    const matSteel = makeMat('mat_cat_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matBrass = makeMat('mat_cat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matCloth = makeMat('mat_cat_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCape = makeMat('mat_cat_cape', 'cloth_accent', {
        color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_cat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matFur = makeMat('mat_cat_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.48, metalness: 0.02
    });
    const matFurTip = makeMat('mat_cat_fur_tip', 'organic_skin', {
        color: pal.furTip, roughness: 0.50, metalness: 0.02
    });
    const matInnerEar = makeMat('mat_cat_inner_ear', 'organic_skin', {
        color: pal.innerEar, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_cat_hair', 'secondary_trim', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matDark = makeMat('mat_cat_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.08
    });
    const matGem = makeMat('mat_cat_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTabardCrest = makeCanvasDecal('mat_cat_tabard_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.46;
        const rSun = w * 0.30;
        ctx.strokeStyle = pal.brass;
        ctx.fillStyle = pal.brass;
        ctx.lineWidth = w * 0.028;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rSun * 0.68, cy + Math.sin(ang) * rSun * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rSun * 1.15, cy + Math.sin(ang) * rSun * 1.15);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rSun * 0.60, 0, Math.PI * 2);
        ctx.fillStyle = pal.cape;
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.ellipse(cx, cy + rSun * 0.12, rSun * 0.26, rSun * 0.20, 0, 0, Math.PI * 2);
        ctx.fill();
        const toes = [[-0.24, -0.14], [-0.08, -0.26], [0.08, -0.26], [0.24, -0.14]];
        for (const [tx, ty] of toes) {
            ctx.beginPath();
            ctx.ellipse(cx + tx * rSun, cy + ty * rSun, rSun * 0.09, rSun * 0.12, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_oath;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cat_steel) matByName.mat_cat_steel.color.set(p.steel);
        if (matByName.mat_cat_brass) matByName.mat_cat_brass.color.set(p.brass);
        if (matByName.mat_cat_cloth) matByName.mat_cat_cloth.color.set(p.cloth);
        if (matByName.mat_cat_cape) matByName.mat_cat_cape.color.set(p.cape);
        if (matByName.mat_cat_leather) matByName.mat_cat_leather.color.set(p.leather);
        if (matByName.mat_cat_fur) matByName.mat_cat_fur.color.set(p.fur);
        if (matByName.mat_cat_fur_tip) matByName.mat_cat_fur_tip.color.set(p.furTip);
        if (matByName.mat_cat_inner_ear) matByName.mat_cat_inner_ear.color.set(p.innerEar);
        if (matByName.mat_cat_hair) matByName.mat_cat_hair.color.set(p.hair);
        if (matByName.mat_cat_dark) matByName.mat_cat_dark.color.set(p.dark);
        if (matByName.mat_cat_gem) {
            matByName.mat_cat_gem.color.set(g);
            setDayEmissive(matByName.mat_cat_gem, g, 0.28);
            setNightEmissive(matByName.mat_cat_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.14 * S, 0.016 * S, 2.2 / (0.11 * S), 0.6 / (0.14 * S), { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), -0.02 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDark));
    trunk.torsoPivot.add(torsoMesh);

    const gambesonGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_gambeson', gambesonGeo, matCloth)));
    gambesonGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const trimBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.39, L.torsoH * 0.45, {
        isTrimBand: true, thickness: 0.012 * S
    });
    const trimBand = makeMesh('cuirass_brass_trim', trimBandGeo, matBrass);
    trimBand.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(trimBand);
    trimBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('paladin_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.42, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('reliquary_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -0.35, -0.10);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('reliquary_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.028 * S, pouchPos[1] + 0.010 * S, pouchPos[2] + 0.018 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.34, 0.010 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.012 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oath_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const frontCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.69, 0, 0.010 * S);
    const corePivot = makeBonePivot('core_pivot', trunk.upperTorsoHost, [frontCorePos[0], trunk.toUpperTorsoY(frontCorePos[1]), frontCorePos[2]], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const sunBezelGeo = makeBeveledExtrude(makeCogPoints(8, 0.052 * S, 0.036 * S, 0.45), 0.014 * S, 0.003 * S, { axis: 'z' });
    const sunBezel = makeMesh('chest_sun_bezel', sunBezelGeo, matBrass);
    sunBezel.position.set(0, 0, -0.004 * S);
    corePivot.add(sunBezel);
    sunBezelGeo.dispose();

    const coreGemGeo = makeRoundedBox(0.040 * S, 0.052 * S, 0.022 * S, 0.014 * S, 2, 2.3);
    const coreGem = markNamedPart(makeMesh('chest_oath_core', coreGemGeo, matGem, false));
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.19 * S, 0.032 * S, 0.012 * S, 2, 2.4, 0.92), 0.10);
    const backPlate = markNamedPart(makeMesh('back_spine_plate', backPlateGeo, matSteel));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backCrestGeo = makeBeveledExtrude(makeCogPoints(6, 0.042 * S, 0.028 * S, 0.48), 0.014 * S, 0.003 * S, { axis: 'z' });
    const backCrest = makeMesh('back_relic_seal', backCrestGeo, matBrass);
    backCrest.position.set(0, trunk.toUpperTorsoY(backPos[1] + 0.01 * S), backPos[2] - 0.024 * S);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const tabardW = 0.175 * S;
    const tabardH = 0.30 * S;
    const frontTabardGeo = makeSubdividedSheet(tabardW, tabardH, 0.012 * S, {
        centered: false, topWidthRatio: 0.90, bottomWidthRatio: 1.08, wrapCurvX: 0.85, curveZ: 0.022 * S, segX: 8, segY: 10
    });
    const frontTabard = markNamedPart(makeMesh('paladin_front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    mountSurfaceDecal('tabard_heraldry_decal', frontTabard, matTabardCrest, [tabardW * 0.78, tabardH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    const gorgetPts = [];
    const rGorget = 0.088 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        gorgetPts.push([Math.sin(a) * rGorget, trunk.toUpperTorsoY(L.torsoH - 0.006 * S + Math.cos(a) * 0.008 * S), Math.cos(a) * rGorget * 0.94]);
    }
    const gorgetGeo = makeTaperedTube(gorgetPts, 0.022 * S, 20, 8, { closed: true, aspect: 1.15 });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matBrass)));
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const muzzlePos = evalVinylHeadPoint(L.headH, 0, -18, -0.006 * S);
    const muzzleGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.054 * S, 0.026 * S, 2, 2.3);
    const muzzleMesh = makeMesh('feline_muzzle_pad', muzzleGeo, matFurTip);
    muzzleMesh.position.set(muzzlePos[0], headCenterY + muzzlePos[1], muzzlePos[2]);
    trunk.headPivot.add(muzzleMesh);
    muzzleGeo.dispose();

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushPos = evalVinylHeadPoint(L.headH, sgn * 30, -14, 0.003 * S);
        const blushGeo = makeRoundedBox(0.042 * S, 0.020 * S, 0.010 * S, 0.008 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sideTag}`, blushGeo, matInnerEar, false);
        blush.position.set(blushPos[0], headCenterY + blushPos[1], blushPos[2]);
        blush.rotation.set(0, sgn * 0.48, 0);
        trunk.headPivot.add(blush);
        blushGeo.dispose();

        const tuftPos = evalVinylHeadPoint(L.headH, sgn * 66, -15, -0.008 * S);
        const tuftGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.042 * S, -0.010 * S, 0.012 * S], [sgn * 0.062 * S, -0.022 * S, 0.006 * S]], [0.028 * S, 0.020 * S, 0.005 * S], 8, 6, { aspect: 0.72 });
        const tuft = makeMesh(`cheek_tuft_${sideTag}`, tuftGeo, matFurTip);
        tuft.position.set(tuftPos[0], headCenterY + tuftPos[1], tuftPos[2]);
        trunk.headPivot.add(tuft);
        tuftGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matInnerEar, lip: matDark }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'open_helm',
        underHelmet: headgearStyle === 'open_helm'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 48, 48, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earRoot[0], headCenterY + earRoot[1], earRoot[2]], {
            role: 'feline_ear', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 26], z: [-18, 18] }
        });
        const earPts = [
            [0, -0.010 * S, 0],
            [sgn * 0.028 * S, 0.055 * S, 0.006 * S],
            [sgn * 0.052 * S, 0.125 * S, 0.014 * S],
            [sgn * 0.064 * S, 0.162 * S, 0.018 * S]
        ];
        const earOuterGeo = makeTaperedTube(earPts, [0.050 * S, 0.042 * S, 0.024 * S, 0.006 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`cat_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earInnerPts = [
            [sgn * 0.008 * S, 0.010 * S, 0.014 * S],
            [sgn * 0.030 * S, 0.062 * S, 0.019 * S],
            [sgn * 0.050 * S, 0.122 * S, 0.022 * S]
        ];
        const earInnerGeo = makeTaperedTube(earInnerPts, [0.028 * S, 0.022 * S, 0.007 * S], 8, 6, {
            profile: 'd_trim', aspect: 0.50, normalHint: [0, 0, 1]
        });
        earPivot.add(makeMesh(`cat_ear_inner_${side}`, earInnerGeo, matInnerEar));
        earInnerGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14);
            const earCuff = makeMesh('cat_ear_gold_cuff_l', cuffGeo, matBrass, false);
            earCuff.position.set(0.046 * S, 0.095 * S, 0.014 * S);
            earCuff.rotation.set(Math.PI * 0.42, 0.25, -0.35);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face', expand: 1.07, crownExpand: 1.09, sideExpand: 1.06, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 26, faceBotElevDeg: -46,
            browPeak: 0.024 * S, browOverhang: 0.018 * S, crownRidge: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matSteel));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 34, 0.028 * S);
        const browGemGeo = makeRoundedBox(0.032 * S, 0.040 * S, 0.018 * S, 0.009 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], headCenterY + browGemPos[1], browGemPos[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else {
        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -110 + (i / 14) * 220;
            const elev = 28 - Math.abs(az) * 0.08;
            const pt = evalVinylHeadPoint(L.headH, az, elev, 0.018 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 6, { aspect: 1.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('paladin_circlet_band', circletGeo, matBrass)));
        circletGeo.dispose();

        const crestPos = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const crestBezelGeo = makeBeveledExtrude(makeCogPoints(6, 0.034 * S, 0.022 * S, 0.45), 0.012 * S, 0.003 * S, { axis: 'z' });
        const crestBezel = makeMesh('circlet_sun_crest', crestBezelGeo, matBrass);
        crestBezel.position.set(crestPos[0], headCenterY + crestPos[1], crestPos[2]);
        trunk.headPivot.add(crestBezel);
        crestBezelGeo.dispose();

        const crestGemGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.007 * S, 2, 2.4);
        const crestGem = makeMesh('circlet_gem', crestGemGeo, matGem, false);
        crestGem.position.set(crestPos[0], headCenterY + crestPos[1], crestPos[2] + 0.008 * S);
        trunk.headPivot.add(crestGem);
        crestGemGeo.dispose();

        if (headgearStyle === 'crown_crest') {
            for (const sgn of [-1, 1]) {
                const wingPts = [
                    evalVinylHeadPoint(L.headH, sgn * 16, 36, 0.022 * S),
                    evalVinylHeadPoint(L.headH, sgn * 36, 54, 0.038 * S),
                    evalVinylHeadPoint(L.headH, sgn * 56, 68, 0.056 * S)
                ].map(([x, y, z]) => [x, headCenterY + y, z]);
                const wingGeo = makeTaperedTube(wingPts, [0.016 * S, 0.022 * S, 0.006 * S], 10, 6, { profile: 'blade_lock', aspect: 0.45 });
                trunk.headPivot.add(markNamedPart(makeMesh(`crown_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matBrass)));
                wingGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const elbowCopGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.044 * S, 0.018 * S, 2, 2.4);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matBrass);
        elbowCop.position.set(0, 0.005 * S, -0.046 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 1.04, pH * 0.24, 0.014 * S, 2.8 / Math.max(0.05, pW), 0.6 / Math.max(0.05, pH), { oval: 0.3 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            pTrim.position.set(sgn * (pW * 0.56), -0.024 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.024 * S, 0.065 * S, 0.105 * S, 0.008 * S, 2, 2.3);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.26), 0.062 * S, 0);
                finMesh.rotation.set(0, 0, -sgn * 0.30);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        } else {
            const capGeo = makeCurvedPatch(0.10 * S, 0.105 * S, 0.016 * S, 2.6 / (0.10 * S), 1.4 / (0.105 * S), { oval: 0.75 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.010 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDark, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-18, 18], z: side === 'l' ? [-12, 28] : [-28, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.80, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matSteel));
        cuisseGeo.dispose();

        const kneePadGeo = makeRoundedBox(0.082 * S, 0.076 * S, 0.048 * S, 0.022 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_poleyn_${side}`, kneePadGeo, matBrass);
        kneePad.position.set(0, 0.008 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel, sole: matDark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.028 * S, -(pelvisD * 0.5 - 0.012 * S)], {
        role: 'feline_tail', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.022 * S],
        [0, -0.048 * S, -0.11 * S],
        [0.024 * S, -0.018 * S, -0.24 * S],
        [0.042 * S, 0.085 * S, -0.34 * S],
        [0.022 * S, 0.205 * S, -0.37 * S]
    ];
    const tailRadii = [0.034 * S, 0.030 * S, 0.027 * S, 0.025 * S, 0.017 * S];
    const tailRig = makeSkinnedTube('cat_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 8
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-20, 20] } });
    }
    const tailTipGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.042 * S, 0.019 * S, 2, 2.3);
    const tailTip = makeMesh('cat_tail_tip', tailTipGeo, matFurTip);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailRingGeo = new THREE.TorusGeometry(0.033 * S, 0.006 * S, 8, 14);
    const tailRing = makeMesh('tail_brass_band', tailRingGeo, matBrass, false);
    tailRing.position.set(0, -0.024 * S, -0.058 * S);
    tailRing.rotation.set(0.32, 0, 0);
    tailPivot.add(tailRing);
    tailRingGeo.dispose();

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S,
            topClearance: 0.018 * S, extraBackClearance: 0.028 * S, claspMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_char_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, headCenterY, 0], radius: L.headH * 0.52, layer: 'character'
    });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}