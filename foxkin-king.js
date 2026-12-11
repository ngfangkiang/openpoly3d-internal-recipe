// Asset: foxkin_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character (vinyl_chibi) | Rig: biped_humanoid
// Features: Articulated fox ears, skinned plush tail, royal crown/circlet, layered cuirass, cape & crest decal

export const meta = {
    id: 'foxkin_king',
    name: 'Foxkin King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'royal_npc'],
    sceneTags: ['character', 'foxkin', 'beastkin', 'king', 'royalty', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sovereign', options: ['crimson_sovereign', 'kitsune_ivory', 'twilight_monarch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'imperial_crown', options: ['imperial_crown', 'war_circlet', 'none'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Sovereign', values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'imperial_crown', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Unarmored Prince', values: { colorway: 'kitsune_ivory', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'none', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emperor', values: { colorway: 'crimson_sovereign', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'imperial_crown', hasCape: true, scale: 1.20 } },
        night_or_state: { label: 'Twilight Monarch', values: { colorway: 'twilight_monarch', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'war_circlet', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kitsune Warlord', values: { colorway: 'kitsune_ivory', accentColor: '#FF3B6B', buildWidth: 0.98, pauldronsTier: 3, headgearStyle: 'war_circlet', hasCape: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_fox_scepter', 'foxkin_royal_throne', 'kitsune_guard_halberd', 'vulpin_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sovereign', 'kitsune_ivory', 'twilight_monarch'], 'crimson_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['imperial_crown', 'war_circlet', 'none'], 'imperial_crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        crimson_sovereign: {
            fur: '#D66B2C', cream: '#F5E8D4', earInner: '#D9887A', hair: '#9A3D18',
            robe: '#9E2A3A', cape: '#861F2E', leather: '#4B2E1E', sole: '#2D1C14',
            gold: '#D8A842', steel: '#B8C4D0', gem: '#FF9E2C', iris: '#E8A825'
        },
        kitsune_ivory: {
            fur: '#EFECE6', cream: '#FFF8EE', earInner: '#E5A6A0', hair: '#DDD2C2',
            robe: '#2B4C7E', cape: '#1F3860', leather: '#3B343E', sole: '#231F26',
            gold: '#E0B44A', steel: '#C8D2DE', gem: '#FF3B6B', iris: '#D93B58'
        },
        twilight_monarch: {
            fur: '#7D889B', cream: '#DDE5F0', earInner: '#9E8CA8', hair: '#414B5E',
            robe: '#382B52', cape: '#281E3D', leather: '#252230', sole: '#181620',
            gold: '#C8B078', steel: '#9BA8B8', gem: '#00E5FF', iris: '#00C8E8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_sovereign;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        earLen: 0.21 * S, tailLen: 0.66 * S, rMed: 0.042 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.48, metalness: 0.02, aoBottom: 0.78 });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.50, metalness: 0.02, aoBottom: 0.82 });
    const matEarInner = makeMat('mat_fox_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.46, metalness: 0.02 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matRobe = makeMat('mat_royal_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_royal_cape', 'cloth_accent', { color: pal.cape, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_royal_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_boot_sole', 'wood_natural', { color: pal.sole, roughness: 0.78, metalness: 0.02 });
    const matGold = makeMat('mat_royal_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_royal_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGem = makeMat('mat_royal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fox_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.robe;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        // Stylized geometric fox crest emblem
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.50, cy - r * 0.06);
        ctx.lineTo(cx - r * 0.42, cy - r * 0.54);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.24);
        ctx.lineTo(cx, cy - r * 0.44);
        ctx.lineTo(cx + r * 0.14, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.54);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.06);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.02, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_sovereign;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_ear_inner) matByName.mat_fox_ear_inner.color.set(p.earInner);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_royal_robe) matByName.mat_royal_robe.color.set(p.robe);
        if (matByName.mat_royal_cape) matByName.mat_royal_cape.color.set(p.cape);
        if (matByName.mat_royal_leather) matByName.mat_royal_leather.color.set(p.leather);
        if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
        if (matByName.mat_royal_gold) matByName.mat_royal_gold.color.set(p.gold);
        if (matByName.mat_royal_steel) matByName.mat_royal_steel.color.set(p.steel);
        if (matByName.mat_royal_gem) {
            matByName.mat_royal_gem.color.set(g);
            setDayEmissive(matByName.mat_royal_gem, g, 0.28);
            setNightEmissive(matByName.mat_royal_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Royal Skirt / Tabard
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tabardGeo = makeSubdividedSheet(0.145 * S * buildWidth, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.78, bottomWidthRatio: 1.15, curveZ: 0.025 * S, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('royal_tabard_front', tabardGeo, matRobe));
    tabardMesh.position.set(0, 0.06 * S, pelvisD * 0.5 + 0.012 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardHemGeo = makeRoundedBox(0.165 * S * buildWidth, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const tabardHem = makeMesh('royal_tabard_hem', tabardHemGeo, matGold);
    tabardHem.position.set(0, -0.172 * S, pelvisD * 0.5 + 0.038 * S);
    trunk.hipsPivot.add(tabardHem);
    tabardHemGeo.dispose();

    // Torso, Tunic, Royal Cuirass & Belt (<= 3 stacked shells)
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCream));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('royal_tunic', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('royal_cuirass', cuirassGeo, matGold));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.142 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('royal_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('royal_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.016 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('royal_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Chest Crest Medallion + Circular Decal
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.012 * S);
    const medGeo = new THREE.CylinderGeometry(L.rMed, L.rMed * 1.06, 0.018 * S, 18);
    medGeo.rotateX(Math.PI * 0.5);
    const chestMedallion = markNamedPart(makeMesh('chest_medallion', medGeo, matGold));
    chestMedallion.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    mountSurfaceDecal('royal_crest_decal', chestMedallion, matCrestDecal, [L.rMed * 1.78, L.rMed * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Hero Asymmetry 1: Diagonal Royal Gold-Trimmed Bandolier Sash + Left Shoulder Brooch
    const sashStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.008 * S);
    const sashEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.008 * S);
    const sashGeo = makeTorsoConformedStrap(torsoSpec, sashStart, sashEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const sashMesh = markNamedPart(makeMesh('royal_diagonal_sash', sashGeo, matLeather));
    trunk.torsoPivot.add(sashMesh);
    sashGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.85, 0.58, 0.016 * S);
    const broochMesh = makeMesh('sash_brooch_l', makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.010 * S, 2, 2.5), matGem, false);
    broochMesh.position.set(broochPos[0], trunk.toUpperTorsoY(broochPos[1]), broochPos[2]);
    trunk.upperTorsoHost.add(broochMesh);

    // Hero Asymmetry 2: Right Hip Royal Pouch & Left Hip Royal Wax Seal Pendant
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.42, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.056 * S, 0.016 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    hipPouch.rotation.set(0, -0.25, -0.14);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('hip_pouch_clasp_r', makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGold);
    pouchClasp.position.set(pouchPos[0] - 0.026 * S, pouchPos[1] - 0.015 * S, pouchPos[2] + 0.018 * S);
    trunk.torsoPivot.add(pouchClasp);

    // Neck Column & Plush Cream Fox Fur Ruff
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0.002 * S], [0.132 * S, 0.022 * S], [0.138 * S, 0.050 * S],
        [0.115 * S, 0.072 * S], [0.068 * S, 0.076 * S], [0, 0.072 * S]
    ], 18, [1.06 * buildWidth, 1.0, 0.96]);
    const furRuff = markNamedPart(makeMesh('royal_fur_ruff', ruffGeo, matCream));
    furRuff.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.032 * S), 0.004 * S);
    trunk.upperTorsoHost.add(furRuff);
    ruffGeo.dispose();

    // Head, Eyes, Fox Muzzle, Cheek Tufts & Hair
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matFur, nose: matSole, lip: matLeather
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'stoic_line'
    });

    // Cream Fox Cheek Fur Tufts (flanking cheeks, strictly clear of front face)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 2; i++) {
            const basePt = evalVinylHeadPoint(L.headH, sgn * (64 + i * 10), -14 - i * 8, -0.012 * S);
            const tipPt = [basePt[0] + sgn * (0.068 - i * 0.012) * S, basePt[1] - (0.018 + i * 0.014) * S, basePt[2] - 0.018 * S];
            const midPt = [(basePt[0] + tipPt[0]) * 0.5, (basePt[1] + tipPt[1]) * 0.5 + 0.006 * S, (basePt[2] + tipPt[2]) * 0.5 + 0.005 * S];
            const tuftGeo = makeTaperedTube([basePt, midPt, tipPt], [0.026 * S, 0.018 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] });
            const tuftMesh = makeMesh(`cheek_tuft_${side}_${i + 1}`, tuftGeo, matCream);
            tuftMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(tuftMesh);
            tuftGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: false, underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Autonomous Beastkin Joint Extension: Articulated Pointed Fox Ears (ear_l_pivot, ear_r_pivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 46, -0.018 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'beast_ear', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: side === 'l' ? { x: [-20, 25], z: [-15, 30] } : { x: [-20, 25], z: [-30, 15] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.08, sgn * 0.22, -sgn * 0.34] });

        const earPath = [[0, 0, 0], [0, L.earLen * 0.38, 0.008 * S], [0, L.earLen * 0.76, 0.002 * S], [0, L.earLen, -0.010 * S]];
        const earGeo = makeLoftSurface(earPath, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.036 * S },
            { t: 0.38, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.034 * S },
            { t: 0.76, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.020 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.005 * S }
        ], { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        earOffset.add(markNamedPart(makeMesh(`fox_ear_${side}`, earGeo, matFur)));
        earGeo.dispose();

        const earInnerGeo = makeLoftSurface([
            [0, L.earLen * 0.10, 0.015 * S], [0, L.earLen * 0.44, 0.020 * S], [0, L.earLen * 0.74, 0.012 * S]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.010 * S },
            { t: 0.5, profile: 'circle', scaleX: 0.030 * S, scaleY: 0.011 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.005 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        earOffset.add(makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matEarInner));
        earInnerGeo.dispose();

        const earTipGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.004 * S], [0.016 * S, 0.036 * S], [0, 0.062 * S]
        ], 10);
        const earTip = makeMesh(`fox_ear_tip_${side}`, earTipGeo, matHair);
        earTip.position.set(0, L.earLen * 0.72, -0.002 * S);
        earOffset.add(earTip);
        earTipGeo.dispose();

        const earFluffGeo = makeTaperedTube([
            [0, L.earLen * 0.06, 0.016 * S], [sgn * 0.014 * S, L.earLen * 0.22, 0.026 * S], [sgn * 0.022 * S, L.earLen * 0.34, 0.020 * S]
        ], [0.018 * S, 0.014 * S, 0.004 * S], 6, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        earOffset.add(makeMesh(`fox_ear_fluff_${side}`, earFluffGeo, matCream));
        earFluffGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16);
            const earRing = makeMesh('fox_ear_ring_l', earRingGeo, matGold);
            earRing.position.set(0.038 * S, L.earLen * 0.42, 0.004 * S);
            earRing.rotation.set(0, Math.PI * 0.5, 0.25);
            earOffset.add(earRing);
        }
    }

    // Royal Headgear (imperial_crown | war_circlet | none)
    if (headgearStyle === 'imperial_crown') {
        const crownGroup = makeOffsetGroup(trunk.headPivot, 'royal_crown_mount', {
            pos: [0, L.headH * 0.90, 0.006 * S], rot: [-0.08, 0, 0]
        });
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.098 * S, 0], [0.108 * S, 0.014 * S], [0.104 * S, 0.048 * S],
            [0.116 * S, 0.066 * S], [0.098 * S, 0.072 * S], [0.088 * S, 0.064 * S], [0, 0.058 * S]
        ], 20, [1.0, 1.0, 0.96]), 0.14);
        crownGroup.add(markNamedPart(makeMesh('royal_crown_band', crownBandGeo, matGold)));
        crownBandGeo.dispose();

        const velvetCapGeo = makeLatheProfile([
            [0, 0.018 * S], [0.086 * S, 0.020 * S], [0.090 * S, 0.054 * S], [0.074 * S, 0.086 * S], [0.036 * S, 0.102 * S], [0, 0.106 * S]
        ], 18, [1.0, 1.0, 0.96]);
        crownGroup.add(makeMesh('royal_crown_velvet', velvetCapGeo, matRobe));
        velvetCapGeo.dispose();

        const spireCount = 5;
        for (let i = 0; i < spireCount; i++) {
            const ang = (i / spireCount) * Math.PI * 2;
            const isFront = i === 0;
            const spireH = (isFront ? 0.082 : 0.056) * S;
            const spireGeo = makeLatheProfile([
                [0, 0], [0.018 * S, 0.002 * S], [0.012 * S, spireH * 0.65], [0.016 * S, spireH * 0.85], [0, spireH]
            ], 8);
            const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, matGold);
            spire.position.set(Math.sin(ang) * 0.098 * S, 0.056 * S, Math.cos(ang) * 0.094 * S);
            spire.rotation.set(Math.cos(ang) * 0.16, 0, -Math.sin(ang) * 0.16);
            crownGroup.add(spire);
            spireGeo.dispose();
        }

        const crownGemGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.020 * S, 0.010 * S, 2, 2.4);
        const crownGem = markNamedPart(makeMesh('crown_gem_front', crownGemGeo, matGem, false));
        crownGem.position.set(0, 0.042 * S, 0.104 * S);
        crownGroup.add(crownGem);
        crownGemGeo.dispose();

        const orbFinial = makeMesh('crown_orb_finial', new THREE.OctahedronGeometry(0.020 * S, 1), matGold);
        orbFinial.position.set(0, 0.118 * S, 0);
        crownGroup.add(orbFinial);
    } else if (headgearStyle === 'war_circlet') {
        const circletGroup = makeOffsetGroup(trunk.headPivot, 'war_circlet_mount', {
            pos: [0, L.headH * 0.72, 0.008 * S], rot: [-0.04, 0, 0]
        });
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = -Math.PI * 0.78 + (i / 16) * Math.PI * 1.56;
            bandPts.push([Math.sin(a) * (L.headRx * 0.96), -Math.cos(a) * 0.016 * S, Math.cos(a) * (L.headRz * 0.96)]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.013 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        circletGroup.add(markNamedPart(makeMesh('war_circlet_band', bandGeo, matGold)));
        bandGeo.dispose();

        const crestGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.4, 0.65);
        const crestPlate = makeMesh('war_circlet_crest', crestGeo, matGold);
        crestPlate.position.set(0, 0.006 * S, L.headRz * 0.98);
        circletGroup.add(crestPlate);
        crestGeo.dispose();

        const circGem = markNamedPart(makeMesh('war_circlet_gem', makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.007 * S, 2, 2.4), matGem, false));
        circGem.position.set(0, 0.006 * S, L.headRz * 0.98 + 0.010 * S);
        circletGroup.add(circGem);
    }

    // Arms, Bracers, Mitten Hands & Tiered Royal Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`royal_bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.06, yEndFrac: 0.28, clearance: 0.018 * S, flareTop: 0.016 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, cuffTrimGeo, matLeather));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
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
            const pW = 0.128 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.85, 0.028 * S, 0.115 * S, 0.012 * S, 2, 2.4);
                const pTrim = makeMesh(`pauldron_fur_trim_${side}`, trimGeo, matCream);
                pTrim.position.set(sgn * (pW * 0.24), 0.044 * S, 0);
                pTrim.rotation.set(0, 0, -sgn * 0.28);
                pPivot.add(pTrim);
                trimGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGem, false);
                pGem.position.set(sgn * (pW * 0.52), 0.026 * S, 0.038 * S);
                pPivot.add(pGem);
            }
        }
    }

    // Legs, Royal Knee Cops & Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.042 * S, 0.016 * S, 2, 2.5), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matGold);
        kneeGuard.position.set(0, -0.022 * S, 0.046 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matGold, trim: matSteel
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Autonomous Beastkin Soft-Skinning Extension: Plush Sweeping Fox Tail (tail_pivot -> tail_1..4_bone)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.5 - 0.022 * S)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0],
        [0.02 * S, -0.04 * S, -L.tailLen * 0.28],
        [0.07 * S, 0.02 * S, -L.tailLen * 0.62],
        [0.12 * S, 0.16 * S, -L.tailLen * 0.88],
        [0.15 * S, 0.28 * S, -L.tailLen * 1.0]
    ];
    const tailRadii = [0.052 * S, 0.088 * S, 0.112 * S, 0.086 * S, 0.024 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 22, radialSeg: 14
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 25], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tailTipGeo = makeLatheProfile([
        [0, 0], [0.074 * S, 0.015 * S], [0.082 * S, 0.055 * S], [0.048 * S, 0.125 * S], [0, 0.175 * S]
    ], 14);
    const tailTip = markNamedPart(makeMesh('fox_tail_tip', tailTipGeo, matCream));
    tailTip.position.set(0, -0.02 * S, -0.01 * S);
    tailTip.rotation.set(-0.75, 0, -0.22);
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    const tailBandGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 16);
    const tailBand = makeMesh('tail_gold_band', tailBandGeo, matGold);
    tailBand.position.set(0, 0, -0.02 * S);
    tailRig.bones[1].add(tailBand);

    // Royal Cape (called AFTER all tunic/cuirass/belt shells)
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.62 * S,
            topWidth: L.torsoW * 0.94, bottomWidthRatio: 1.52,
            flareZ: -0.14 * S, shoulderWrapZ: 0.045 * S,
            claspMat: matGold, shoulderStrap: true
        });
    }

    // Standard + Role-Specific Sockets & Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.48, 0.04 * S, 0.08 * S], [0, 0.4, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}