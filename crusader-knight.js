// Asset: crusader_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy Plate Crusader Paladin (vinyl_chibi 4.2x head ratio, articulated visor, pauldrons, skinned cape)
// Rig: biped_humanoid (lite_11 / standard_15 trunk + visor_pivot + pauldron_l/r_pivot + cape_1..3_bone)

export const meta = {
    id: 'crusader_knight',
    name: 'Crusader Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'paladin', 'knight', 'crusader', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'templar_ivory', options: ['templar_ivory', 'crimson_vanguard', 'obsidian_oath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'great_helm', options: ['great_helm', 'open_barbute', 'bare_knight'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Templar Hero', values: { colorway: 'templar_ivory', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'great_helm', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Squire Unhelmed', values: { colorway: 'templar_ivory', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_knight', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Grand Marshal', values: { colorway: 'crimson_vanguard', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'great_helm', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Vigil', values: { colorway: 'obsidian_oath', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'great_helm', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Barbute', values: { colorway: 'crimson_vanguard', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'open_barbute', hasCape: false, scale: 1.0 } }
    },
    relatedAssets: ['crusader_heater_shield', 'templar_broadsword', 'medieval_warhorse', 'gothic_chapel_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['templar_ivory', 'crimson_vanguard', 'obsidian_oath'], 'templar_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['great_helm', 'open_barbute', 'bare_knight'], 'great_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        templar_ivory: { surcoat: '#F0E6D2', cape: '#C93B4B', steel: '#B8C4D0', iron: '#3E4652', brass: '#D4A24C', leather: '#5A3A22', skin: '#F4C6A8', hair: '#3B2820', emblem: '#C93B4B', relic: '#FF9E2C' },
        crimson_vanguard: { surcoat: '#B8323E', cape: '#EFE5D0', steel: '#C2CCD6', iron: '#3A414A', brass: '#E0B050', leather: '#4C3020', skin: '#F2C1A0', hair: '#2A2F3A', emblem: '#F4E8C8', relic: '#FFB347' },
        obsidian_oath: { surcoat: '#2C323E', cape: '#7D2436', steel: '#535D6C', iron: '#252A34', brass: '#C99B45', leather: '#33251C', skin: '#E9BEA3', hair: '#232732', emblem: '#D4A24C', relic: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.templar_ivory;
    const relicHex = resolveHex(accentColor, pal.relic);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.375 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_crusader_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_crusader_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSurcoat = makeMat('mat_crusader_surcoat', 'cloth_accent', { color: pal.surcoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_crusader_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_crusader_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_crusader_steel', 'primary_surface', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.36 });
    const matIron = makeMat('mat_crusader_iron', 'secondary_trim', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal' });
    const matBrass = makeMat('mat_crusader_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.42 });
    const matRelic = makeMat('mat_crusader_relic', 'emissive_core', {
        color: relicHex, roughness: 0.12, metalness: 0.12,
        emissive: relicHex, emissiveIntensity: 0.28,
        dayEmissive: relicHex, dayEmissiveIntensity: 0.28,
        nightEmissive: relicHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrossMat = makeCanvasDecal('mat_crusader_cross_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const armW = w * 0.18;
        const flare = w * 0.29;
        const pad = w * 0.10;
        ctx.fillStyle = pal.emblem;
        ctx.beginPath();
        ctx.moveTo(cx - flare * 0.5, pad);
        ctx.lineTo(cx + flare * 0.5, pad);
        ctx.lineTo(cx + armW * 0.5, cy - armW * 0.5);
        ctx.lineTo(w - pad, cy - flare * 0.5);
        ctx.lineTo(w - pad, cy + flare * 0.5);
        ctx.lineTo(cx + armW * 0.5, cy + armW * 0.5);
        ctx.lineTo(cx + flare * 0.5, h - pad);
        ctx.lineTo(cx - flare * 0.5, h - pad);
        ctx.lineTo(cx - armW * 0.5, cy + armW * 0.5);
        ctx.lineTo(pad, cy + flare * 0.5);
        ctx.lineTo(pad, cy - flare * 0.5);
        ctx.lineTo(cx - armW * 0.5, cy - armW * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
    }, { size: 256, roughness: 0.65, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.templar_ivory;
        const r = rHex(applied.accentColor, p.relic);
        if (matByName.mat_crusader_surcoat) matByName.mat_crusader_surcoat.color.set(p.surcoat);
        if (matByName.mat_crusader_cape) matByName.mat_crusader_cape.color.set(p.cape);
        if (matByName.mat_crusader_steel) matByName.mat_crusader_steel.color.set(p.steel);
        if (matByName.mat_crusader_iron) matByName.mat_crusader_iron.color.set(p.iron);
        if (matByName.mat_crusader_brass) matByName.mat_crusader_brass.color.set(p.brass);
        if (matByName.mat_crusader_leather) matByName.mat_crusader_leather.color.set(p.leather);
        if (matByName.mat_crusader_relic) {
            matByName.mat_crusader_relic.color.set(r);
            setDayEmissive(matByName.mat_crusader_relic, r, 0.28);
            setNightEmissive(matByName.mat_crusader_relic, r, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('crusader_gambeson', torsoSpec.makeTorsoGeo(), matIron));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.022 * S });
    const surcoatMesh = markNamedPart(makeMesh('crusader_surcoat', surcoatGeo, matSurcoat));
    trunk.torsoPivot.add(surcoatMesh);
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('crusader_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestEmblemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, 0, 0.004 * S);
    const emblemVGeo = makeRoundedBox(0.024 * S, 0.125 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const emblemV = makeMesh('chest_cross_v', emblemVGeo, matBrass);
    emblemV.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1]), chestEmblemPos[2]);
    trunk.upperTorsoHost.add(emblemV);
    emblemVGeo.dispose();

    const emblemHGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const emblemH = makeMesh('chest_cross_h', emblemHGeo, matBrass);
    emblemH.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1] + 0.016 * S), chestEmblemPos[2] + 0.002 * S);
    trunk.upperTorsoHost.add(emblemH);
    emblemHGeo.dispose();

    const chestGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.007 * S, 2, 2.5);
    const chestGem = makeMesh('chest_relic_gem', chestGemGeo, matRelic, false);
    chestGem.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1] + 0.016 * S), chestEmblemPos[2] + 0.008 * S);
    chestGem.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(chestGem);
    chestGemGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    const beltMesh = markNamedPart(makeMesh('crusader_belt', beltGeo, matLeather));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matRelic, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry 1: Diagonal leather sword baldric across chest + brass shoulder clasp
    const baldricGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.09 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    const baldricMesh = makeMesh('baldric_strap', baldricGeo, matLeather);
    trunk.torsoPivot.add(baldricMesh);
    baldricGeo.dispose();

    // Hero Asymmetry 2: Right-hip leather relic pouch & brass clasp
    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.56, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.078 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = makeMesh('relic_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('relic_pouch_clasp_r', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchAnchor[0] - 0.022 * S, pouchAnchor[1] + 0.008 * S, pouchAnchor[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Left-hip scabbard frog hardware (pairs with hip_sheath_l socket)
    const frogAnchor = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI * 0.54, 0.014 * S);
    const frogGeo = makeRoundedBox(0.032 * S, 0.085 * S, 0.044 * S, 0.008 * S, 2, 2.3);
    const frogMesh = makeMesh('scabbard_frog_l', frogGeo, matLeather);
    frogMesh.position.set(frogAnchor[0], frogAnchor[1], frogAnchor[2]);
    trunk.torsoPivot.add(frogMesh);
    frogGeo.dispose();

    // Back focal armored bracket (ensures rich back_34 detail even when hasCape is false)
    const backAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.008 * S);
    const backBracketGeo = makeRoundedBox(0.15 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const backBracket = makeMesh('back_armor_bracket', backBracketGeo, matIron);
    backBracket.position.set(backAnchor[0], trunk.toUpperTorsoY(backAnchor[1]), backAnchor[2]);
    trunk.upperTorsoHost.add(backBracket);
    backBracketGeo.dispose();

    const backStudGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const backStud = makeMesh('back_relic_seal', backStudGeo, matBrass);
    backStud.position.set(backAnchor[0], trunk.toUpperTorsoY(backAnchor[1]), backAnchor[2] - 0.014 * S);
    backStud.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(backStud);
    backStudGeo.dispose();

    // Front & back lower surcoat tabard lappets + side steel tassets
    const frontTabGeo = makeSubdividedSheet(0.155 * S, 0.24 * S, 0.014 * S, { segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 1.08, curveZ: 0.016 * S, wrapCurvX: 0.8, centered: false });
    const frontTabard = markNamedPart(makeMesh('tabard_front', frontTabGeo, matSurcoat));
    frontTabard.position.set(0, 0.04 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabGeo.dispose();
    mountSurfaceDecal('decal_tabard_cross', frontTabard, decalCrossMat, [0.115 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S] });

    const backTabGeo = makeSubdividedSheet(0.175 * S, 0.24 * S, 0.014 * S, { segX: 6, segY: 6, topWidthRatio: 0.94, bottomWidthRatio: 1.10, curveZ: -0.02 * S, wrapCurvX: -0.7, centered: false });
    const backTabard = makeMesh('tabard_back', backTabGeo, matSurcoat);
    backTabard.position.set(0, 0.04 * S, -(pelvisD * 0.5 + 0.018 * S));
    trunk.hipsPivot.add(backTabard);
    backTabGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.016 * S, 2.2 / Math.max(0.06, 0.115 * S), 0.8 / Math.max(0.06, 0.145 * S), { oval: 0.35 }), 0.12);
        const tasset = makeMesh(`tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.025 * S, 0.015 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.44, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    // Neck column + sculpted steel gorget collar (LatheProfile around neck_column)
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0.064 * S, 0.0],
        [0.105 * S, 0.006 * S],
        [0.112 * S, 0.024 * S],
        [0.088 * S, 0.052 * S],
        [0.074 * S, 0.064 * S],
        [0.064 * S, 0.058 * S]
    ], 18);
    const gorgetMesh = makeMesh('steel_gorget', gorgetGeo, matSteel);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Eyes, Facial Features, Hair & Headgear
    const headMesh = markNamedPart(makeMesh('crusader_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: relicHex, pupilShape: 'round', highlightStyle: 'single', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_knight') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletGeo = makeLatheProfile([
            [L.headRx * 1.03, 0],
            [L.headRx * 1.08, 0.004 * S],
            [L.headRx * 1.08, 0.028 * S],
            [L.headRx * 1.03, 0.032 * S]
        ], 24, [1.0, 1.0, L.headRz / L.headRx]);
        const circlet = markNamedPart(makeMesh('knight_circlet', circletGeo, matBrass));
        circlet.position.set(0, L.headH * 0.62, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();
    } else if (headgearStyle === 'open_barbute') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const barbuteCfg = {
            style: 'combat_helm', expand: 1.10, crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.11,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -36,
            chinGuard: false, crownRidge: 0.024 * S, browPeak: 0.016 * S, napeFlare: 0.018 * S
        };
        const barbuteGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, barbuteCfg), 0.14);
        const barbuteMesh = markNamedPart(makeMesh('barbute_helm', barbuteGeo, matSteel));
        barbuteMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(barbuteMesh);
        barbuteGeo.dispose();

        const crestGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.24 * S, 0.008 * S, 2, 2.3);
        const crestMesh = makeMesh('barbute_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.96, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.12, crownExpand: 1.15, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 32, faceBotElevDeg: -34,
            chinGuard: false, crownRidge: 0.026 * S, browPeak: 0.014 * S, napeFlare: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('great_helm_shell', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Hinged visor_pivot for Crusader armored visor
        const visorPivotRel = [0, 0.025 * S, 0.035 * S];
        const visorPivot = mountPivotAtLocal(
            'visor_pivot',
            trunk.headPivot,
            [visorPivotRel[0], L.headH * 0.46 + visorPivotRel[1], visorPivotRel[2]],
            { role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } }
        );
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', visorThick: 0.018 * S, keelRidge: 0.014 * S, pivotOrigin: visorPivotRel
        }), 0.14);
        const visorMesh = markNamedPart(makeMesh('great_helm_visor', visorGeo, matSteel));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        // Brass Crusader cross trim & localized glowing eye-slit bar on visor
        const visorBarVGeo = makeRoundedBox(0.024 * S, 0.16 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const visorBarV = makeMesh('visor_cross_v', visorBarVGeo, matBrass);
        visorBarV.position.set(0, -0.028 * S, L.headRz * 1.12 - visorPivotRel[2] + 0.006 * S);
        visorPivot.add(visorBarV);
        visorBarVGeo.dispose();

        const visorBarHGeo = makeRoundedBox(0.21 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const visorBarH = makeMesh('visor_cross_h', visorBarHGeo, matBrass);
        visorBarH.position.set(0, -0.004 * S, L.headRz * 1.11 - visorPivotRel[2] + 0.004 * S);
        visorPivot.add(visorBarH);
        visorBarHGeo.dispose();

        const slitGlowGeo = makeRoundedBox(0.145 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const slitGlow = makeMesh('visor_eye_slit_glow', slitGlowGeo, matRelic, false);
        slitGlow.position.set(0, -0.004 * S, L.headRz * 1.12 - visorPivotRel[2] + 0.011 * S);
        visorPivot.add(slitGlow);
        slitGlowGeo.dispose();

        // Helmet crown brass finial & crest
        const crownBandGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.25 * S, 0.008 * S, 2, 2.3);
        const crownBand = makeMesh('helm_crown_ridge', crownBandGeo, matBrass);
        crownBand.position.set(0, L.headH * 0.96, -0.005 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.004 * S], [0.016 * S, 0.022 * S], [0.022 * S, 0.044 * S], [0, 0.056 * S]
        ], 12);
        const finial = makeMesh('helm_crown_finial', finialGeo, matBrass);
        finial.position.set(0, L.headH * 0.975, 0);
        trunk.headPivot.add(finial);
        finialGeo.dispose();
    }

    // Arms, Rerebraces, Vambraces, Armored Mitten Gauntlets & Articulated Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matIron, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.80, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matSteel));
        rerebraceGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel));
        vambraceGeo.dispose();

        const couterGeo = makeRoundedBox(0.052 * S, 0.054 * S, 0.052 * S, 0.016 * S, 2, 2.3);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matBrass);
        couter.position.set(sgn * 0.022 * S, -0.01 * S, -0.024 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matIron, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.72, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.3);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
            pTrim.position.set(sgn * (pW * 0.38), 0.054 * S, 0);
            pTrim.rotation.z = -sgn * 0.34;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const hautGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.105 * S, 0.007 * S, 2, 2.3);
                const haut = makeMesh(`pauldron_guard_${side}`, hautGeo, matBrass);
                haut.position.set(sgn * 0.016 * S, 0.068 * S, 0);
                haut.rotation.z = -sgn * 0.18;
                pPivot.add(haut);
                hautGeo.dispose();
            }
        } else {
            const capGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.092 * S, 0.022 * S, 2, 2.3);
            const cap = makeMesh(`shoulder_cap_${side}`, capGeo, matSteel);
            cap.position.set(sgn * 0.012 * S, -0.01 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        }
    }

    // Legs (Tightened heavy plate limitsDeg), Poleyns, Greaves & Armored Sabatons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-12, 12], z: [-18, 18] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 95] } });

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.76, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matSteel));
        greaveGeo.dispose();

        const poleynGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.042 * S, 0.018 * S, 2, 2.4);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass);
        poleyn.position.set(0, -0.018 * S, 0.048 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matSteel, sole: matLeather, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Skinned Crusader Cape (called AFTER outer surcoat, cuirass, belt & gorget)
    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.10 * S,
            claspMat: matBrass, shoulderStrap: true
        });
    }

    // Mandatory + Role Sockets & Analytical Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.54 + 0.018 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, 0, 0.12], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_crusader_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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