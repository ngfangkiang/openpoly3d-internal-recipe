// Asset: solar_valkyrie_lancer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Solar Valkyrie Lancer with Feather-Crested Helm (vinyl_chibi biped_humanoid)
// 11/15-joint unified skeleton, articulated pauldrons, skinned cape, feather-crested helm

export const meta = {
    id: 'solar_valkyrie_lancer',
    name: 'Solar Valkyrie Lancer with Feather-Crested Helm',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_pauldrons', 'skinned_cape'],
    sceneTags: ['character', 'valkyrie', 'paladin', 'knight', 'lancer', 'solar', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_gold', options: ['solar_gold', 'dawn_ivory', 'eclipse_obsidian'] },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.20, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'feather_crested_helm', options: ['feather_crested_helm', 'winged_circlet', 'sun_visor_helm'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Valkyrie', values: { colorway: 'solar_gold', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'feather_crested_helm', hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dawn Squire', values: { colorway: 'dawn_ivory', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'winged_circlet', hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Seraph Lancer', values: { colorway: 'solar_gold', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'feather_crested_helm', hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Eclipse Sentinel', values: { colorway: 'eclipse_obsidian', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'sun_visor_helm', hasCape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Vanguard', values: { colorway: 'dawn_ivory', buildWidth: 1.00, pauldronsTier: 3, headgearStyle: 'winged_circlet', hasCape: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['solar_valkyrie_lance', 'seraphic_feather_wings', 'radiant_kite_shield', 'sunstone_war_charger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_gold', 'dawn_ivory', 'eclipse_obsidian'], 'solar_gold');
    const buildWidth = clamp(options.buildWidth, 0.92, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['feather_crested_helm', 'winged_circlet', 'sun_visor_helm'], 'feather_crested_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, buildWidth, pauldronsTier, headgearStyle, hasCape, nightMode, scale: S });

    const PALETTES = {
        solar_gold: {
            armor: '#E8DEC8', gold: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22',
            feather: '#FFF6E5', skin: '#F4C6A8', hair: '#C9923E', gem: '#FF9E2C', visor: '#FFB84D'
        },
        dawn_ivory: {
            armor: '#EEF5FB', gold: '#D9B25F', cloth: '#2F6FD6', leather: '#4A3525',
            feather: '#FFF6E5', skin: '#F4C6A8', hair: '#B86B43', gem: '#00E5FF', visor: '#8FD3F4'
        },
        eclipse_obsidian: {
            armor: '#3A414A', gold: '#D4A24C', cloth: '#7A2438', leather: '#262A34',
            feather: '#D8C8B0', skin: '#EBC0A4', hair: '#262A34', gem: '#FF3B6B', visor: '#FF6B8B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.solar_gold;
    const gemHex = resolveHex(options.accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.065 * 0.42 * S,
        rCoreGem: 0.024 * S
    });

    const matSkin = makeMat('mat_valk_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matArmor = makeMat('mat_valk_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.78, hdrClearcoat: 0.35
    });
    const matGold = makeMat('mat_valk_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.40
    });
    const matCloth = makeMat('mat_valk_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_valk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matFeather = makeMat('mat_valk_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHair = makeMat('mat_valk_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBlush = makeMat('mat_valk_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.52, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGem = makeMat('mat_valk_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVisor = makeMat('mat_valk_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.14, metalness: 0.28, transparent: true, opacity: 0.72, depthWrite: false,
        emissive: pal.visor, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.visor, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.visor, nightEmissiveIntensity: 0.55
    });

    const decalSolarMat = makeCanvasDecal('decal_solar_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.34);
            ctx.lineTo(w * 0.06, -w * 0.12);
            ctx.lineTo(-w * 0.06, -w * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_valk_armor) matByName.mat_valk_armor.color.set(p.armor);
        if (matByName.mat_valk_gold) matByName.mat_valk_gold.color.set(p.gold);
        if (matByName.mat_valk_cloth) matByName.mat_valk_cloth.color.set(p.cloth);
        if (matByName.mat_valk_leather) matByName.mat_valk_leather.color.set(p.leather);
        if (matByName.mat_valk_feather) matByName.mat_valk_feather.color.set(p.feather);
        if (matByName.mat_valk_skin) matByName.mat_valk_skin.color.set(p.skin);
        if (matByName.mat_valk_hair) matByName.mat_valk_hair.color.set(p.hair);
        if (matByName.mat_valk_gem) {
            matByName.mat_valk_gem.color.set(g);
            setDayEmissive(matByName.mat_valk_gem, g, 0.28);
            setNightEmissive(matByName.mat_valk_gem, g, 1.45);
        }
        if (matByName.mat_valk_visor) {
            matByName.mat_valk_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_valk_visor, p.visor, 0.08);
            setNightEmissive(matByName.mat_valk_visor, p.visor, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('valkyrie_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valkyrie_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('valkyrie_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valkyrie_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, -0.025 * S], [0.095 * S, -0.025 * S], [0.104 * S, 0.0],
        [0.088 * S, 0.026 * S], [0.068 * S, 0.030 * S], [0, 0.030 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_gorget_collar', gorgetGeo, matGold);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0.004 * S);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const chestCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.009 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    bezelGeo.rotateX(Math.PI * 0.5);
    const chestBezel = makeMesh('chest_sun_bezel', bezelGeo, matGold);
    chestBezel.position.set(chestCenter[0], trunk.toUpperTorsoY(chestCenter[1]), chestCenter[2]);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('chest_sun_decal', chestBezel, decalSolarMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCenter[0], trunk.toUpperTorsoY(chestCenter[1]), chestCenter[2] + 0.022 * S
    ], { role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] } });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0));
    coreGemGeo.scale(0.85, 1.15, 0.60);
    corePivot.add(markNamedPart(makeMesh('solar_core_gem', coreGemGeo, matGem, false)));

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.066 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    beltGemGeo.scale(1.0, 1.2, 0.55);
    const beltGem = makeMesh('belt_buckle_gem', beltGemGeo, matGem, false);
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.013 * S);
    trunk.torsoPivot.add(beltGem);

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.012 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.012 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('valkyrie_baldric_strap', baldricGeo, matGold)));
    baldricGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', hipPouchGeo, matLeather));
    hipPouch.position.set(pelvisW * 0.5 + 0.024 * S, 0.02 * S, 0.022 * S);
    hipPouch.rotation.set(0, 0.22, -0.10);
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matGold, false);
    pouchClasp.position.set(pelvisW * 0.5 + 0.048 * S, 0.024 * S, 0.042 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.14 * S, 0.25 * S, 0.012 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.84, bottomWidthRatio: 1.08, curveZ: 0.038 * S, wrapCurvX: 0.7, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('valkyrie_front_tabard', tabardGeo, matCloth));
    tabardMesh.position.set(0, 0.055 * S, hipSlice.rz + 0.028 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.152 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('valkyrie_tabard_hem', tabardHemGeo, matGold);
    tabardHem.position.set(0, -0.185 * S, hipSlice.rz + 0.064 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.145 * S, 0.014 * S, 2.2 / (0.115 * S), 0.9 / (0.145 * S), { oval: 0.65 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.48 + 0.012 * S), -0.025 * S, 0.025 * S);
        tasset.rotation.set(0.12, sgn * 1.15, -sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.66, 0.006 * S);
    const backSpineGeo = makeRoundedBox(0.095 * S, 0.22 * S, 0.032 * S, 0.012 * S, 2, 2.4, 1.15);
    const backSpine = markNamedPart(makeMesh('back_spine_plate', backSpineGeo, matArmor));
    backSpine.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.008 * S));
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const backCrestGeo = makeRoundedBox(0.135 * S, 0.044 * S, 0.028 * S, 0.010 * S, 2, 2.5);
    const backCrest = makeMesh('back_solar_clasp', backCrestGeo, matGold);
    backCrest.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.80), -(backSlice.rz + 0.020 * S));
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('valkyrie_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const isHelmeted = headgearStyle !== 'winged_circlet';
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: isHelmeted, hasAhoge: !isHelmeted
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const helmGroup = makeGroup('valkyrie_headgear_grp');
    helmGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmGroup);

    const helmCfg = {
        style: 'combat_helm',
        crownExpand: 1.10,
        sideExpand: 1.09,
        backExpand: 1.10,
        wallThick: 0.016 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 20,
        faceBotElevDeg: -46,
        browPeak: 0.022 * S,
        browOverhang: 0.016 * S,
        cheekDropDeg: 18,
        napeDropDeg: 16,
        napeFlare: 0.014 * S
    };

    if (isHelmeted) {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        helmGroup.add(markNamedPart(makeMesh('valkyrie_helm_shell', helmGeo, matArmor)));
        helmGeo.dispose();

        const diademPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -90 + i * 18;
            const el = 23 + Math.cos((az * Math.PI) / 180) * 4;
            diademPts.push(evalVinylHeadPoint(L.headH, az, el, 0.028 * S));
        }
        const diademGeo = makeTaperedTube(diademPts, 0.012 * S, 16, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0] });
        helmGroup.add(makeMesh('helm_gold_diadem', diademGeo, matGold));
        diademGeo.dispose();

        const combPts = [
            evalVinylHeadPoint(L.headH, 0, 48, 0.032 * S),
            evalVinylHeadPoint(L.headH, 0, 72, 0.044 * S),
            evalVinylHeadPoint(L.headH, 0, 88, 0.048 * S),
            evalVinylHeadPoint(L.headH, 180, 70, 0.046 * S),
            evalVinylHeadPoint(L.headH, 180, 44, 0.040 * S),
            evalVinylHeadPoint(L.headH, 180, 16, 0.030 * S)
        ];
        const combGeo = makeTaperedTube(combPts, [0.012 * S, 0.020 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.012 * S], 18, 8, {
            profile: 'blade_lock', aspect: 1.8, widthHint: [1, 0, 0]
        });
        helmGroup.add(markNamedPart(makeMesh('helm_crest_comb', combGeo, matGold)));
        combGeo.dispose();

        const crestSpecs = [
            { az: 0, el: 56, len: 0.14 * S, w: 0.040 * S, pitch: -0.75 },
            { az: 0, el: 78, len: 0.18 * S, w: 0.046 * S, pitch: -0.45 },
            { az: 180, el: 76, len: 0.21 * S, w: 0.050 * S, pitch: -0.15 },
            { az: 180, el: 54, len: 0.22 * S, w: 0.048 * S, pitch: 0.20 },
            { az: 180, el: 32, len: 0.19 * S, w: 0.042 * S, pitch: 0.55 }
        ];
        crestSpecs.forEach((cs, idx) => {
            const p = evalVinylHeadPoint(L.headH, cs.az, cs.el, 0.046 * S);
            const fGeo = makeFeatherGeo(cs.len, cs.w, 0.008 * S, {
                segL: 5, ringPts: 6, droop: 0.032 * S, style: 'plume_phoenix'
            });
            const fMesh = makeMesh(`helm_crest_plume_${idx}`, fGeo, idx % 2 === 0 ? matCloth : matFeather);
            fMesh.position.set(p[0], p[1], p[2]);
            fMesh.rotation.set(cs.pitch, Math.PI, 0);
            helmGroup.add(fMesh);
            fGeo.dispose();
        });

        if (headgearStyle === 'sun_visor_helm') {
            const visorPivotOffset = [0, 0.02 * S, 0.04 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
            ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] } });
            const visorGeo = makeHelmetVisor(L.headH, {
                ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: visorPivotOffset
            });
            visorPivot.add(markNamedPart(makeMesh('helm_sun_visor', visorGeo, matVisor, false)));
            visorGeo.dispose();
        }
    } else {
        const circletPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + i * 22.5;
            const el = 24 + Math.cos((az * Math.PI) / 180) * 4;
            circletPts.push(evalVinylHeadPoint(L.headH, az, el, 0.020 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 24, 8, { profile: 'd_trim', closed: true, aspect: 1.5, normalHint: [0, 1, 0] });
        helmGroup.add(markNamedPart(makeMesh('valkyrie_winged_circlet', circletGeo, matGold)));
        circletGeo.dispose();
    }

    const browJewelPos = evalVinylHeadPoint(L.headH, 0, 28, (isHelmeted ? 0.034 : 0.024) * S);
    const browJewelGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    browJewelGeo.scale(0.85, 1.35, 0.60);
    const browJewel = makeMesh('helm_brow_gem', browJewelGeo, matGem, false);
    browJewel.position.set(browJewelPos[0], browJewelPos[1], browJewelPos[2]);
    helmGroup.add(browJewel);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingBase = evalVinylHeadPoint(L.headH, sgn * 84, 22, (isHelmeted ? 0.030 : 0.022) * S);
        const claspGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
        ], 12);
        claspGeo.rotateZ(-sgn * Math.PI * 0.5);
        const clasp = makeMesh(`helm_wing_clasp_${side}`, claspGeo, matGold);
        clasp.position.set(wingBase[0], wingBase[1], wingBase[2]);
        helmGroup.add(clasp);
        claspGeo.dispose();

        const plumeTiers = [
            { len: 0.21 * S, w: 0.044 * S, liftY: 0.024 * S, pitch: -0.58, yaw: sgn * 0.34, mat: matFeather },
            { len: 0.175 * S, w: 0.038 * S, liftY: 0.008 * S, pitch: -0.34, yaw: sgn * 0.28, mat: matGold },
            { len: 0.145 * S, w: 0.034 * S, liftY: -0.008 * S, pitch: -0.10, yaw: sgn * 0.22, mat: matFeather }
        ];
        plumeTiers.forEach((pt, idx) => {
            const fGeo = makeFeatherGeo(pt.len, pt.w, 0.007 * S, {
                segL: 5, ringPts: 6, droop: 0.016 * S, curveX: sgn * 0.014 * S, side, style: 'avian_organic'
            });
            const fMesh = makeMesh(`helm_wing_feather_${side}_${idx}`, fGeo, pt.mat);
            fMesh.position.set(wingBase[0] + sgn * 0.008 * S, wingBase[1] + pt.liftY, wingBase[2]);
            fMesh.rotation.set(pt.pitch, Math.PI + pt.yaw, sgn * 0.18);
            helmGroup.add(fMesh);
            fGeo.dispose();
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.32, yEndFrac: 0.84,
            clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_guard_${side}`, bicepGeo, matArmor));
        bicepGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor)));
        vambraceGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.92,
            clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_gold_trim_${side}`, wristTrimGeo, matGold));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.11 * S, 0.018 * S, 2.8 / (0.105 * S), 1.4 / (0.11 * S), { oval: 0.75 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matGold);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            capMesh.position.set(sgn * 0.026 * S, 0.026 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.128 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.138 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / pW, 1.35 / pH, { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.92, 0.016 * S, pH * 0.88, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_gold_rim_${side}`, trimGeo, matGold);
            trimMesh.position.set(sgn * (pW * 0.38), 0.038 * S, 0);
            trimMesh.rotation.set(0, 0, -sgn * 0.42);
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeFeatherGeo(0.16 * S, 0.044 * S, 0.009 * S, {
                    segL: 5, ringPts: 6, droop: 0.018 * S, curveX: sgn * 0.014 * S, side, style: 'seraphim_mecha'
                });
                const finMesh = makeMesh(`pauldron_winglet_${side}`, finGeo, matGold);
                finMesh.position.set(sgn * (pW * 0.42), 0.042 * S, -0.012 * S);
                finMesh.rotation.set(-0.62, Math.PI + sgn * 0.25, sgn * 0.22);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: side === 'l' ? [-12, 26] : [-26, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.76,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.086 * S, 0.016 * S, 2.8 / (0.088 * S), 1.6 / (0.086 * S), { oval: 0.78 }), 0.12);
        const kneeMesh = makeMesh(`knee_poleyn_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, -0.018 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matLeather, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.70 * S, flareZ: -0.10 * S,
            claspMat: matGold, shoulderStrap: true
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_valkyrie_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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