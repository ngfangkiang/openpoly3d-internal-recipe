// Asset: templar_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: paladin_knight | Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi)
// Features: Great Helm / Open Sallet + Hinged Visor, Conformed Surcoat & Cuirass, Tiered Pauldrons, Skinned Cape

export const meta = {
    id: 'templar_knight',
    name: 'Templar Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'knight', 'paladin', 'templar', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: ['europe_medieval'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_crusader', options: ['ivory_crusader', 'obsidian_oath', 'gilded_seraph'] },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'great_helm', options: ['great_helm', 'open_sallet', 'bare_head'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Templar',
            values: { colorway: 'ivory_crusader', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'great_helm', hasCape: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Initiate',
            values: { colorway: 'ivory_crusader', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare_head', hasCape: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Commander',
            values: { colorway: 'gilded_seraph', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'great_helm', hasCape: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Oath Vigil',
            values: { colorway: 'obsidian_oath', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'open_sallet', hasCape: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Seraph Vanguard',
            values: { colorway: 'gilded_seraph', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'open_sallet', hasCape: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['templar_broad_sword', 'templar_kite_shield', 'crusader_warhorse_mount', 'medieval_chapel_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeVinylHead, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_crusader', 'obsidian_oath', 'gilded_seraph'], 'ivory_crusader');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['great_helm', 'open_sallet', 'bare_head'], 'great_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, buildWidth, pauldronsTier, headgearStyle, hasCape, nightMode, scale: S });

    const PALETTES = {
        ivory_crusader: {
            surcoat: '#F2ECE1', crimson: '#B82E3D', steel: '#B8C4D0', iron: '#3A414A',
            brass: '#D4A24C', leather: '#5A3A22', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C'
        },
        obsidian_oath: {
            surcoat: '#363D49', crimson: '#A62639', steel: '#727D8C', iron: '#272C35',
            brass: '#CC9A3B', leather: '#3D2A20', skin: '#EBC0A2', hair: '#262A34', gem: '#FF3B6B'
        },
        gilded_seraph: {
            surcoat: '#2B5BB8', crimson: '#D9C8A9', steel: '#CFD8E2', iron: '#4B5564',
            brass: '#E2B44B', leather: '#6B4426', skin: '#F4C6A8', hair: '#7A5934', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ivory_crusader;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rSeal: 0.036 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSurcoat = makeMat('mat_char_surcoat', 'cloth_accent', { color: pal.surcoat, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matCrimson = makeMat('mat_char_crimson', 'cloth_accent', { color: pal.crimson, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_char_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matIron = makeMat('mat_char_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestCross = makeCanvasDecal('mat_templar_cross_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const arm = w * 0.36;
        const flare = w * 0.15;
        const waist = w * 0.065;
        ctx.fillStyle = pal.crimson;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx - waist, cy - waist);
        ctx.lineTo(cx - flare, cy - arm);
        ctx.lineTo(cx + flare, cy - arm);
        ctx.lineTo(cx + waist, cy - waist);
        ctx.lineTo(cx + arm, cy - flare);
        ctx.lineTo(cx + arm, cy + flare);
        ctx.lineTo(cx + waist, cy + waist);
        ctx.lineTo(cx + flare, cy + arm);
        ctx.lineTo(cx - flare, cy + arm);
        ctx.lineTo(cx - waist, cy + waist);
        ctx.lineTo(cx - arm, cy + flare);
        ctx.lineTo(cx - arm, cy - flare);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fillStyle = pal.brass;
        ctx.fill();
    }, { size: 512, roughness: 0.42, metalness: 0.18, alphaTest: 0.15 });

    const matReliquarySeal = makeCanvasDecal('mat_reliquary_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.crimson;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * w * 0.12);
            ctx.lineTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_crusader;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_surcoat) matByName.mat_char_surcoat.color.set(p.surcoat);
        if (matByName.mat_char_crimson) matByName.mat_char_crimson.color.set(p.crimson);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.22);
            setNightEmissive(matByName.mat_char_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);

    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matIron));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    const surcoatMesh = markNamedPart(makeMesh('char_surcoat', surcoatGeo, matSurcoat));
    trunk.torsoPivot.add(surcoatMesh);
    surcoatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.019 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('char_chest_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('templar_chest_cross', cuirassMesh, matChestCross, [0.16 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.004 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.009 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const frontTabardGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.145 * S * buildWidth, 0.23 * S, 0.020 * S, 0.007 * S, 2, 2.3, 0.88), 0.08
    );
    const frontTabard = markNamedPart(makeMesh('tabard_front_panel', frontTabardGeo, matSurcoat));
    frontTabard.position.set(0, -0.055 * S, hipSlice.rz + 0.032 * S);
    frontTabard.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const frontTabardBorderGeo = makeRoundedBox(0.032 * S, 0.21 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const frontTabardStripe = makeMesh('tabard_front_stripe', frontTabardBorderGeo, matCrimson, false);
    frontTabardStripe.position.set(0, -0.055 * S, hipSlice.rz + 0.044 * S);
    frontTabardStripe.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabardStripe);
    frontTabardBorderGeo.dispose();

    const backTabardGeo = makeRoundedBox(0.175 * S * buildWidth, 0.24 * S, 0.020 * S, 0.007 * S, 2, 2.3, 0.86);
    const backTabard = makeMesh('tabard_back_panel', backTabardGeo, matSurcoat);
    backTabard.position.set(0, -0.055 * S, -(hipSlice.rz + 0.030 * S));
    backTabard.rotation.x = 0.12;
    trunk.hipsPivot.add(backTabard);
    backTabardGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.125 * S, 0.155 * S, 0.018 * S, 2.4 / Math.max(0.06, 0.125 * S), 0.8 / Math.max(0.06, 0.155 * S), { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (hipSlice.rx + 0.034 * S), -0.018 * S, 0.015 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.48, -sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const reliquaryPos = torsoSpec.evalOuterSurfaceAt(0.055 * S, 1.15, 0.016 * S);
    const reliquaryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.048 * S, 0.012 * S, 2, 2.4), 0.12);
    const reliquaryCase = markNamedPart(makeMesh('hip_reliquary_l', reliquaryGeo, matBrass));
    reliquaryCase.position.set(reliquaryPos[0], reliquaryPos[1] - 0.04 * S, reliquaryPos[2]);
    reliquaryCase.rotation.y = 0.85;
    trunk.torsoPivot.add(reliquaryCase);
    reliquaryGeo.dispose();

    const reliquaryLidGeo = makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal, 0.014 * S], [L.rSeal * 0.82, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const reliquaryMedallion = makeMesh('reliquary_medallion_l', reliquaryLidGeo, matBrass);
    reliquaryMedallion.rotation.z = -Math.PI * 0.5;
    reliquaryMedallion.position.set(reliquaryPos[0] + 0.022 * S, reliquaryPos[1] - 0.04 * S, reliquaryPos[2] + 0.012 * S);
    trunk.torsoPivot.add(reliquaryMedallion);
    reliquaryLidGeo.dispose();

    mountSurfaceDecal('reliquary_seal_decal', reliquaryMedallion, matReliquarySeal, [L.rSeal * 1.65, L.rSeal * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -1.25, 0.015 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.052 * S, 0.015 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.03 * S, pouchPos[2]);
    pouchMesh.rotation.y = -0.75;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const sealRibbonGeo = makeRoundedBox(0.022 * S, 0.115 * S, 0.008 * S, 0.003 * S, 2, 2.2);
    const sealRibbon = makeMesh('purity_seal_ribbon_r', sealRibbonGeo, matSurcoat, false);
    sealRibbon.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] - 0.095 * S, pouchPos[2] + 0.018 * S);
    sealRibbon.rotation.set(0.08, -0.75, 0.12);
    trunk.torsoPivot.add(sealRibbon);
    sealRibbonGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.21 * S, 0.032 * S, 0.010 * S, 2, 2.4), 0.12);
    const backSpine = markNamedPart(makeMesh('back_spine_housing', backSpineGeo, matSteel));
    backSpine.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const backCrossVGeo = makeRoundedBox(0.024 * S, 0.145 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const backCrossV = makeMesh('back_cross_v', backCrossVGeo, matBrass, false);
    backCrossV.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.016 * S);
    trunk.upperTorsoHost.add(backCrossV);
    backCrossVGeo.dispose();

    const backCrossHGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.3);
    const backCrossH = makeMesh('back_cross_h', backCrossHGeo, matBrass, false);
    backCrossH.position.set(0, trunk.toUpperTorsoY(backPlatePos[1] + 0.022 * S), backPlatePos[2] - 0.016 * S);
    trunk.upperTorsoHost.add(backCrossH);
    backCrossHGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matIron);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.112 * S, 0.018 * S], [0.092 * S, 0.055 * S], [0.076 * S, 0.062 * S], [0, 0.062 * S]
    ], 20);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget_collar', gorgetGeo, matSteel));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'bare_head') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.07, 0], [L.headRx * 1.09, 0.026 * S], [L.headRx * 1.05, 0.032 * S], [0, 0.032 * S]
        ], 24);
        const circlet = makeMesh('knight_circlet', circletGeo, matBrass);
        circlet.position.set(0, L.headH * 0.64, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();
    } else if (headgearStyle === 'open_sallet') {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const salletCfg = {
            style: 'combat_helm',
            expand: 1.12, crownExpand: 1.15, sideExpand: 1.12, backExpand: 1.14,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 26, faceBotElevDeg: -10,
            chinGuard: false, browPeak: 0.016 * S, napeFlare: 0.020 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, salletCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('templar_sallet_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.05 * S, 0.02 * S], {
            role: 'visor_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-58, 5] }
        });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...salletCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, 0.05 * S, 0.02 * S]
        }), 0.14);
        visorPivot.add(markNamedPart(makeMesh('templar_sallet_visor', visorGeo, matBrass)));
        visorGeo.dispose();

        const crestGeo = makeBeveledExtrude([
            [-0.14 * S, 0], [-0.08 * S, 0.055 * S], [0.06 * S, 0.062 * S], [0.13 * S, 0.022 * S], [0.10 * S, -0.012 * S], [-0.12 * S, -0.012 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const crestMesh = makeMesh('helm_crown_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.96, -0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const greatHelmCfg = {
            style: 'eva_helmet',
            expand: 1.13, crownExpand: 1.16, sideExpand: 1.12, backExpand: 1.13,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -36,
            aperturePower: 2.8, browOverhang: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, greatHelmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('templar_great_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.04 * S, 0.02 * S], {
            role: 'visor_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
        });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...greatHelmCfg, visorStyle: 'tactical_armored', keelRidge: 0.014 * S, pivotOrigin: [0, 0.04 * S, 0.02 * S]
        }), 0.14);
        visorPivot.add(markNamedPart(makeMesh('templar_great_visor', visorGeo, matSteel)));
        visorGeo.dispose();

        const vBarGeo = makeRoundedBox(0.028 * S, 0.195 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const vBar = makeMesh('visor_cross_vertical', vBarGeo, matBrass);
        vBar.position.set(0, -0.045 * S, L.headRz * 1.14);
        visorPivot.add(vBar);
        vBarGeo.dispose();

        const hBarGeo = makeRoundedBox(0.185 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const hBar = makeMesh('visor_cross_horizontal', hBarGeo, matBrass);
        hBar.position.set(0, -0.015 * S, L.headRz * 1.13);
        visorPivot.add(hBar);
        hBarGeo.dispose();

        const slitGeo = makeRoundedBox(0.155 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.0);
        const slitMesh = makeMesh('visor_eye_slit_glow', slitGeo, matGem, false);
        slitMesh.position.set(0, -0.015 * S, L.headRz * 1.115);
        visorPivot.add(slitMesh);
        slitGeo.dispose();

        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.13, 0], [L.headRx * 1.16, 0.032 * S], [L.headRx * 1.11, 0.038 * S], [0, 0.038 * S]
        ], 24);
        const crownBand = makeMesh('helm_crown_band', crownBandGeo, matBrass);
        crownBand.position.set(0, L.headH * 0.78, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crestGeo = makeBeveledExtrude([
            [-0.15 * S, 0], [-0.09 * S, 0.068 * S], [0.05 * S, 0.072 * S], [0.14 * S, 0.026 * S], [0.11 * S, -0.012 * S], [-0.13 * S, -0.012 * S]
        ], 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const crestMesh = makeMesh('helm_crown_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.96, -0.008 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matIron, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.76,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matSteel));
        rerebraceGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86,
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_vambrace_${side}`, vambraceGeo, matSteel)));
        vambraceGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.90,
            clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_trim_${side}`, wristTrimGeo, matBrass, false));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matIron, {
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
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.022 * S, 0.022 * S, pH * 0.72, 0.006 * S, 2, 2.3);
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass, false);
            pTrim.position.set(sgn * (pW * 0.62), -0.012 * S, 0);
            pTrim.rotation.z = -sgn * 0.44;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude([
                    [-0.045 * S, 0], [-0.012 * S, 0.072 * S], [0.042 * S, 0.056 * S], [0.055 * S, 0]
                ], 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
                const finMesh = makeMesh(`pauldron_haute_piece_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * 0.024 * S, 0.048 * S, 0);
                finMesh.rotation.z = sgn * 0.22;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.72,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        });
        leg.upperAttachFrame.add(makeMesh(`cuisse_plate_${side}`, cuisseGeo, matSteel));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.088 * S, 0.020 * S, 3.2 / Math.max(0.04, 0.088 * S), 2.4 / Math.max(0.04, 0.088 * S), { oval: 0.78 }), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matBrass);
        poleyn.position.set(0, 0.006 * S, 0.068 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSteel, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCrimson, {
            scale: S, style: 'full_cape', length: 0.74 * S,
            topWidth: L.torsoW * 0.92, bottomWidthRatio: 1.48,
            flareZ: -0.11 * S, claspMat: matBrass, shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.055 * S, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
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