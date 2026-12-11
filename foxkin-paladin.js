// Asset: foxkin_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Foxkin Paladin — Hybrid Soft-Rigged Biped with Articulated Fox Ears, Fluffy Tail & Paladin Plate
export const meta = {
    id: 'foxkin_paladin',
    name: 'Foxkin Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'paladin', 'knight', 'foxkin', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_vanguard', options: ['sunlit_vanguard', 'arctic_sentinel', 'crimson_inquisitor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['none', 'circlet', 'open_helm'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunlit Vanguard', values: { colorway: 'sunlit_vanguard', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Squire Initiate', values: { colorway: 'sunlit_vanguard', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templar', values: { colorway: 'arctic_sentinel', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Night Vigil', values: { colorway: 'crimson_inquisitor', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Sentinel', values: { colorway: 'arctic_sentinel', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: false, scale: 1.0 } }
    },
    relatedAssets: ['suncrest_paladin_greatsword', 'foxkin_kite_shield', 'sanctuary_warhorse_mount', 'cathedral_relic_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeSmoothBlob, makeVinylHead, makeHelmetShell, bakeConvexEdgeHighlight,
        evalVinylHeadPoint, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_vanguard', 'arctic_sentinel', 'crimson_inquisitor'], 'sunlit_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'circlet', 'open_helm'], 'circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        sunlit_vanguard: {
            fur: '#D96B2B', cream: '#FFF4E0', earTip: '#3B241C', hair: '#8C3A1B',
            steel: '#C4CED9', brass: '#D4A24C', cloth: '#2F6FD6', leather: '#5A3A22',
            darkIron: '#363D47', gem: '#FF9E2C', blush: '#FF8A80'
        },
        arctic_sentinel: {
            fur: '#DCE4EE', cream: '#F7FAFF', earTip: '#4B5568', hair: '#6E7D91',
            steel: '#C8D4E0', brass: '#D8B86A', cloth: '#36558F', leather: '#464E5C',
            darkIron: '#2D333D', gem: '#00E5FF', blush: '#FF9AA2'
        },
        crimson_inquisitor: {
            fur: '#A84426', cream: '#F8E8D4', earTip: '#2A1B16', hair: '#3B241C',
            steel: '#8B95A3', brass: '#D4A24C', cloth: '#C93B4B', leather: '#472E1E',
            darkIron: '#282D35', gem: '#FF3B6B', blush: '#FF8A80'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.sunlit_vanguard;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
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
        earLen: 0.19 * S,
        earW: 0.082 * S,
        tailLen: 0.56 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.46, metalness: 0.02, aoMode: 'warm' });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matEarTip = makeMat('mat_fox_eartip', 'organic_skin', { color: pal.earTip, roughness: 0.50, metalness: 0.02 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSteel = makeMat('mat_paladin_steel', 'primary_surface', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBrass = makeMat('mat_paladin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkIron = makeMat('mat_paladin_iron', 'secondary_trim', { color: pal.darkIron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.78 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: pal.blush, roughness: 0.45, metalness: 0.0 });
    const matGem = makeMat('mat_paladin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_paladin_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.76);
            ctx.lineTo(r * 0.11, -r * 0.34);
            ctx.lineTo(-r * 0.11, -r * 0.34);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    const matTabardDecal = makeCanvasDecal('mat_tabard_heraldry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.10, h * 0.06, w * 0.80, h * 0.88);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.74, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.82);
        ctx.lineTo(w * 0.26, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.62, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.66);
        ctx.lineTo(w * 0.38, h * 0.44);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 384, roughness: 0.78, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_vanguard;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_eartip) matByName.mat_fox_eartip.color.set(p.earTip);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_paladin_steel) matByName.mat_paladin_steel.color.set(p.steel);
        if (matByName.mat_paladin_brass) matByName.mat_paladin_brass.color.set(p.brass);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_iron) matByName.mat_paladin_iron.color.set(p.darkIron);
        if (matByName.mat_paladin_gem) {
            matByName.mat_paladin_gem.color.set(g);
            setDayEmissive(matByName.mat_paladin_gem, g, 0.22);
            setNightEmissive(matByName.mat_paladin_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matLeather));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.145 * S, 0.016 * S, 2.0 / Math.max(0.05, 0.105 * S), 0.7 / Math.max(0.05, 0.145 * S), { oval: 0.65 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.008 * S), -0.02 * S, 0.015 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.5, -sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tTrimGeo = makeRoundedBox(0.022 * S, 0.125 * S, 0.095 * S, 0.006 * S, 2, 2.4);
        const tTrim = makeMesh(`hip_tasset_trim_${side}`, tTrimGeo, matBrass, false);
        tTrim.position.set(sgn * (pelvisW * 0.5 + 0.014 * S), -0.022 * S, 0.015 * S);
        tTrim.rotation.set(0.06, 0, -sgn * 0.14);
        trunk.hipsPivot.add(tTrim);
        tTrimGeo.dispose();
    }

    const tabardGeo = makeSubdividedSheet(0.14 * S * buildWidth, 0.26 * S, 0.012 * S, {
        centered: false, topWidthRatio: 0.86, bottomWidthRatio: 1.08, wrapCurvX: 1.1, curveZ: 0.028 * S, segX: 6, segY: 8
    });
    const tabardMesh = markNamedPart(makeMesh('paladin_tabard_front', tabardGeo, matCloth));
    tabardMesh.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('decal_tabard_heraldry', tabardMesh, matTabardDecal, [0.105 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, -0.015 * S]
    });

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirass = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matSteel));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const rMed = 0.052 * S;
    const medGeo = makeLatheProfile([[0, -0.008 * S], [rMed, -0.008 * S], [rMed * 1.04, 0.004 * S], [rMed * 0.88, 0.012 * S], [0, 0.012 * S]], 16);
    const chestMedallion = makeMesh('chest_sun_medallion', medGeo, matBrass);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();
    mountSurfaceDecal('decal_chest_crest', chestMedallion, matCrestDecal, [rMed * 1.62, rMed * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const oathPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.52, 0.004 * S);
    const oathSeal = makeMesh('oath_seal_l', makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.007 * S, 2, 2.5), matBrass, false);
    oathSeal.position.set(oathPos[0], trunk.toUpperTorsoY(oathPos[1]), oathPos[2]);
    oathSeal.rotation.y = 0.42;
    trunk.upperTorsoHost.add(oathSeal);

    const oathRibbonGeo = makeRoundedBox(0.022 * S, 0.082 * S, 0.008 * S, 0.003 * S, 2, 2.2);
    const oathRibbon = makeMesh('oath_parchment_l', oathRibbonGeo, matCream, false);
    oathRibbon.position.set(oathPos[0] + 0.004 * S, trunk.toUpperTorsoY(oathPos[1] - 0.048 * S), oathPos[2] + 0.002 * S);
    oathRibbon.rotation.set(0.06, 0.42, 0.08);
    trunk.upperTorsoHost.add(oathRibbon);
    oathRibbonGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [L.torsoW * 0.40, L.torsoH * 0.14, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('paladin_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.058 * S, 0.020 * S, 0.009 * S, 2, 2.5), matBrass, false);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);

    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.032 * S, 0.030 * S, 0.018 * S, 0.007 * S, 2, 2.4), matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.28, 0.018 * S);
    const hipPouch = markNamedPart(makeMesh('hip_relic_pouch_r', makeRoundedBox(0.052 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4), matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = 0.12;
    trunk.torsoPivot.add(hipPouch);

    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.024 * S, pouchPos[1] + 0.005 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);

    for (let i = 0; i < 3; i++) {
        const ry = L.torsoH * (0.54 + i * 0.14);
        const backPt = torsoSpec.evalOuterSurfaceAt(ry, Math.PI, 0.006 * S);
        const ridgeGeo = makeRoundedBox(0.11 * S * (1.0 - i * 0.12), 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.4);
        const ridge = makeMesh(`back_spine_ridge_${i + 1}`, ridgeGeo, i === 1 ? matBrass : matSteel);
        ridge.position.set(backPt[0], trunk.toUpperTorsoY(backPt[1]), backPt[2]);
        trunk.upperTorsoHost.add(ridge);
        ridgeGeo.dispose();
    }

    const gorgetGeo = makeLatheProfile([
        [0, -0.025 * S], [0.095 * S, -0.025 * S], [0.105 * S, 0.005 * S],
        [0.088 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.064 * S, -0.025 * S], [0, -0.025 * S]
    ], 18);
    const gorget = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matBrass));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0.004 * S);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('foxkin_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 64, -18, -0.008 * S);
        const cheekGeo = makeSmoothBlob(0.052 * S, { scaleX: 1.35, scaleY: 0.72, scaleZ: 0.92, amp: 0.08, seed: sgn > 0 ? 11 : 17 });
        const cheekTuft = makeMesh(`fox_cheek_tuft_${side}`, cheekGeo, matCream);
        cheekTuft.position.set(cheekPt[0], headCenterY + cheekPt[1], cheekPt[2]);
        cheekTuft.rotation.set(0.10, sgn * 0.25, -sgn * 0.28);
        trunk.headPivot.add(cheekTuft);
        cheekGeo.dispose();

        const blushPt = evalVinylHeadPoint(L.headH, sgn * 30, -15, -0.004 * S);
        const blushGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.4, scaleY: 0.75, scaleZ: 0.45, amp: 0.02 });
        const blushMesh = makeMesh(`fox_blush_${side}`, blushGeo, matBlush, false);
        blushMesh.position.set(blushPt[0], headCenterY + blushPt[1], blushPt[2]);
        trunk.headPivot.add(blushMesh);
        blushGeo.dispose();
    }

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFur, nose: matEarTip, lip: matEarTip
    }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle === 'open_helm'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 56, -0.018 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], headCenterY + earAnchor[1], earAnchor[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 28], z: side === 'l' ? [-22, 14] : [-14, 22] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.12, sgn * 0.16, -sgn * 0.34] });

        const outerEarGeo = makeTaperedTube(
            [[0, -0.015 * S, 0], [0, L.earLen * 0.45, 0.006 * S], [0, L.earLen * 0.85, 0.002 * S], [0, L.earLen, -0.004 * S]],
            [L.earW * 0.56, L.earW * 0.48, L.earW * 0.24, 0.006 * S],
            10, 10, { profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, -1], widthHint: [1, 0, 0] }
        );
        earOff.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, outerEarGeo, matFur)));
        outerEarGeo.dispose();

        const innerEarGeo = makeTaperedTube(
            [[0, 0.01 * S, 0.012 * S], [0, L.earLen * 0.42, 0.016 * S], [0, L.earLen * 0.72, 0.010 * S]],
            [L.earW * 0.32, L.earW * 0.26, 0.006 * S],
            8, 8, { profile: 'd_trim', aspect: 0.42, normalHint: [0, 0, -1], widthHint: [1, 0, 0] }
        );
        earOff.add(makeMesh(`fox_ear_inner_${side}`, innerEarGeo, matCream, false));
        innerEarGeo.dispose();

        const tipGeo = makeSmoothBlob(0.016 * S, { scaleX: 1.0, scaleY: 1.9, scaleZ: 0.72, amp: 0.04 });
        const tipMesh = makeMesh(`fox_ear_tip_${side}`, tipGeo, matEarTip, false);
        tipMesh.position.set(0, L.earLen * 0.88, -0.002 * S);
        earOff.add(tipMesh);
        tipGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
            const cuff = makeMesh('fox_ear_cuff_l', cuffGeo, matBrass, false);
            cuff.position.set(0.024 * S, L.earLen * 0.46, 0.004 * S);
            cuff.rotation.set(Math.PI * 0.5, 0.25, 0);
            earOff.add(cuff);
            cuffGeo.dispose();
        }
    }

    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = -5; i <= 5; i++) {
            const az = i * 20;
            const pt = evalVinylHeadPoint(L.headH, az, 28 + Math.cos((az * Math.PI) / 180) * 4, 0.012 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, [0.008 * S, 0.012 * S, 0.015 * S, 0.012 * S, 0.008 * S], 18, 8, { profile: 'strap', aspect: 0.55 });
        trunk.headPivot.add(markNamedPart(makeMesh('paladin_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.018 * S);
        const tiaraGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.4, 0.72);
        const tiara = makeMesh('circlet_crest', tiaraGeo, matBrass);
        tiara.position.set(browPt[0], headCenterY + browPt[1] + 0.012 * S, browPt[2]);
        trunk.headPivot.add(tiara);
        tiaraGeo.dispose();

        const cGem = makeMesh('circlet_gem', makeSmoothBlob(0.015 * S, { scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, amp: 0.02 }), matGem, false);
        cGem.position.set(browPt[0], headCenterY + browPt[1] + 0.012 * S, browPt[2] + 0.010 * S);
        trunk.headPivot.add(cGem);
    } else if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 28,
            crownRidge: 0.016 * S,
            browPeak: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matSteel));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const crestGem = makeMesh('helm_brow_gem', makeSmoothBlob(0.016 * S, { scaleX: 0.85, scaleY: 1.35, scaleZ: 0.7, amp: 0.02 }), matGem, false);
        crestGem.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        trunk.headPivot.add(crestGem);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.025 * S, -(pelvisD * 0.46)], {
        role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-24, 24], y: [-38, 38] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, 0.02 * S, -L.tailLen * 0.28],
        [0, 0.11 * S, -L.tailLen * 0.58],
        [0, 0.24 * S, -L.tailLen * 0.80],
        [0, 0.34 * S, -L.tailLen * 0.94]
    ];
    const tailRadii = [0.044 * S, 0.082 * S, 0.112 * S, 0.095 * S, 0.032 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 12
    });
    markNamedPart(tailRig.mesh);

    const tailTipGeo = makeSmoothBlob(0.068 * S, { scaleX: 0.92, scaleY: 1.25, scaleZ: 1.12, amp: 0.08, seed: 29 });
    const tailTipMesh = makeMesh('fox_tail_tip', tailTipGeo, matCream);
    tailTipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailTipMesh);
    tailTipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const couterGeo = makeSmoothBlob(0.044 * S, { scaleX: 0.95, scaleY: 1.1, scaleZ: 0.85, amp: 0.04 });
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matBrass, false);
        couter.position.set(0, -0.01 * S, -0.032 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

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
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeCurvedPatch(pW * 1.04, 0.032 * S, 0.026 * S, 2.6 / Math.max(0.05, pW), 0.5, { oval: 0.4 });
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matBrass, false);
            trimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            trimMesh.position.set(sgn * (pW * 0.44), 0.008 * S, 0);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.11 * S, 0.007 * S, 2, 2.4, 0.72);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.18), 0.072 * S, 0);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
                finGeo.dispose();

                const studMesh = makeMesh(`pauldron_gem_${side}`, makeSmoothBlob(0.015 * S, { scaleX: 0.9, scaleY: 0.9, scaleZ: 0.9, amp: 0.02 }), matGem, false);
                studMesh.position.set(sgn * (pW * 0.46), 0.028 * S, 0.042 * S);
                pPivot.add(studMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg', lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const tightUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-24, 24], z: [-14, 14] } };
        registerJoint(leg.upperBone, tightUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const poleynGeo = makeRoundedBox(0.076 * S, 0.078 * S, 0.044 * S, 0.018 * S, 2, 2.4, 0.84);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matSteel);
        poleyn.position.set(0, -0.012 * S, 0.046 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel, sole: matDarkIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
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